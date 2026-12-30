package com.foodrescue.app.service;

import com.foodrescue.app.dto.response.PickupRequestResponse;
import com.foodrescue.app.entity.FoodDonation;
import com.foodrescue.app.entity.NgoProfile;
import com.foodrescue.app.entity.PickupRequest;
import com.foodrescue.app.entity.User;
import com.foodrescue.app.enums.DonationStatus;
import com.foodrescue.app.enums.NgoStatus;
import com.foodrescue.app.enums.RequestStatus;
import com.foodrescue.app.exception.BadRequestException;
import com.foodrescue.app.exception.ResourceNotFoundException;
import com.foodrescue.app.exception.UnauthorizedException;
import com.foodrescue.app.repository.FoodDonationRepository;
import com.foodrescue.app.repository.NgoProfileRepository;
import com.foodrescue.app.repository.PickupRequestRepository;
import com.foodrescue.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PickupRequestService {

    private final PickupRequestRepository requestRepository;
    private final FoodDonationRepository donationRepository;
    private final UserRepository userRepository;
    private final NgoProfileRepository ngoProfileRepository;
    private final DonationService donationService;
    private final QrCodeService qrCodeService;

    @Transactional
    public PickupRequestResponse createRequest(Long donationId, Long ngoId, String message) {
        User ngo = userRepository.findById(ngoId)
                .orElseThrow(() -> new ResourceNotFoundException("NGO not found"));

        NgoProfile profile = ngoProfileRepository.findByUserId(ngoId)
                .orElseThrow(() -> new ResourceNotFoundException("NGO profile not found"));

        if (profile.getStatus() != NgoStatus.VERIFIED) {
            throw new UnauthorizedException("NGO must be verified to request food");
        }

        // Use pessimistic lock to prevent duplicate claims
        FoodDonation donation = donationRepository.findByIdWithLock(donationId)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found"));

        if (donation.getStatus() != DonationStatus.AVAILABLE) {
            throw new BadRequestException("Donation is not available for pickup");
        }
        if (donation.getPickupDeadline().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Donation pickup deadline has passed");
        }
        if (requestRepository.existsByDonationIdAndNgoId(donationId, ngoId)) {
            throw new BadRequestException("You have already requested this donation");
        }

        PickupRequest req = PickupRequest.builder()
                .donation(donation)
                .ngo(ngo)
                .status(RequestStatus.PENDING)
                .message(message)
                .requestedAt(LocalDateTime.now())
                .build();

        donation.setStatus(DonationStatus.REQUESTED);
        donationRepository.save(donation);
        donationService.addTracking(donation, DonationStatus.REQUESTED,
                "Pickup requested by " + profile.getOrganizationName(), ngo.getName());

        return toResponse(requestRepository.save(req));
    }

    @Transactional
    public PickupRequestResponse respondToRequest(Long requestId, boolean approve, String remarks, Long donorId) {
        PickupRequest req = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found"));

        if (!req.getDonation().getDonor().getId().equals(donorId)) {
            throw new UnauthorizedException("Not authorized to respond to this request");
        }
        if (req.getStatus() != RequestStatus.PENDING) {
            throw new BadRequestException("Request has already been processed");
        }

        FoodDonation donation = req.getDonation();

        if (approve) {
            req.setStatus(RequestStatus.APPROVED);
            donation.setStatus(DonationStatus.CLAIMED);

            // Generate QR code for pickup verification
            String qrData = qrCodeService.generateQrCodeData();
            donation.setQrCode(qrData);
            donationRepository.save(donation);

            // Reject all other pending requests for same donation
            requestRepository.findByDonationIdAndStatus(donation.getId(), RequestStatus.PENDING)
                    .stream()
                    .filter(r -> !r.getId().equals(requestId))
                    .forEach(r -> {
                        r.setStatus(RequestStatus.REJECTED);
                        r.setDonorRemarks("Another NGO was selected");
                        r.setRespondedAt(LocalDateTime.now());
                        requestRepository.save(r);
                    });

            donationService.addTracking(donation, DonationStatus.CLAIMED,
                    "Pickup approved for " + req.getNgo().getName(), req.getDonation().getDonor().getName());
        } else {
            req.setStatus(RequestStatus.REJECTED);
            donation.setStatus(DonationStatus.AVAILABLE);
            donation.setQrCode(null);
            donationRepository.save(donation);
            donationService.addTracking(donation, DonationStatus.AVAILABLE,
                    "Pickup request rejected", req.getDonation().getDonor().getName());
        }

        req.setDonorRemarks(remarks);
        req.setRespondedAt(LocalDateTime.now());
        return toResponse(requestRepository.save(req));
    }

    @Transactional
    public PickupRequestResponse verifyQrPickup(String qrCode, Long ngoId) {
        // Find donation by QR code
        FoodDonation donation = donationRepository.findAll().stream()
                .filter(d -> qrCode.equals(d.getQrCode()))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Invalid QR code"));

        if (donation.getStatus() != DonationStatus.CLAIMED) {
            throw new BadRequestException("QR code already used or donation not in CLAIMED status");
        }

        // Find the approved request for this NGO
        PickupRequest req = requestRepository.findByDonationIdAndNgoId(donation.getId(), ngoId)
                .orElseThrow(() -> new ResourceNotFoundException("No approved request found for this NGO"));

        if (req.getStatus() != RequestStatus.APPROVED) {
            throw new UnauthorizedException("You are not the approved NGO for this donation");
        }

        donation.setStatus(DonationStatus.PICKED_UP);
        donation.setQrCode(null); // invalidate QR after use
        donationRepository.save(donation);

        donationService.addTracking(donation, DonationStatus.PICKED_UP,
                "Food picked up - QR verified", req.getNgo().getName());

        return toResponse(req);
    }

    @Transactional
    public PickupRequestResponse confirmDelivery(Long requestId, Long ngoId) {
        PickupRequest req = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found"));

        if (!req.getNgo().getId().equals(ngoId)) {
            throw new UnauthorizedException("Not authorized");
        }

        FoodDonation donation = req.getDonation();
        if (donation.getStatus() != DonationStatus.PICKED_UP) {
            throw new BadRequestException("Donation has not been picked up yet");
        }

        donation.setStatus(DonationStatus.DELIVERED);
        donationRepository.save(donation);
        donationService.addTracking(donation, DonationStatus.DELIVERED,
                "Food delivered successfully", req.getNgo().getName());

        return toResponse(req);
    }

    public List<PickupRequestResponse> getNgoRequests(Long ngoId) {
        return requestRepository.findByNgoId(ngoId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<PickupRequestResponse> getDonorRequests(Long donorId) {
        return requestRepository.findByDonorId(donorId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<PickupRequestResponse> getDonationRequests(Long donationId) {
        return requestRepository.findByDonationId(donationId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    private PickupRequestResponse toResponse(PickupRequest req) {
        NgoProfile profile = ngoProfileRepository.findByUserId(req.getNgo().getId()).orElse(null);
        String qrBase64 = null;
        if (req.getStatus() == RequestStatus.APPROVED && req.getDonation().getQrCode() != null) {
            qrBase64 = qrCodeService.generateQrCodeBase64(req.getDonation().getQrCode());
        }
        return PickupRequestResponse.builder()
                .id(req.getId())
                .donationId(req.getDonation().getId())
                .donationName(req.getDonation().getFoodName())
                .ngoId(req.getNgo().getId())
                .ngoName(req.getNgo().getName())
                .ngoEmail(req.getNgo().getEmail())
                .organizationName(profile != null ? profile.getOrganizationName() : req.getNgo().getName())
                .status(req.getStatus())
                .message(req.getMessage())
                .donorRemarks(req.getDonorRemarks())
                .qrCode(qrBase64)
                .requestedAt(req.getRequestedAt())
                .respondedAt(req.getRespondedAt())
                .createdAt(req.getCreatedAt())
                .donation(donationService.toResponse(req.getDonation()))
                .build();
    }
}
