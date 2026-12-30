package com.foodrescue.app.service;

import com.foodrescue.app.dto.request.DonationRequest;
import com.foodrescue.app.dto.response.DonationResponse;
import com.foodrescue.app.entity.DonationTracking;
import com.foodrescue.app.entity.FoodDonation;
import com.foodrescue.app.entity.User;
import com.foodrescue.app.enums.DonationStatus;
import com.foodrescue.app.enums.FoodCategory;
import com.foodrescue.app.exception.BadRequestException;
import com.foodrescue.app.exception.ResourceNotFoundException;
import com.foodrescue.app.exception.UnauthorizedException;
import com.foodrescue.app.repository.DonationTrackingRepository;
import com.foodrescue.app.repository.FoodDonationRepository;
import com.foodrescue.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService {

    private final FoodDonationRepository donationRepository;
    private final DonationTrackingRepository trackingRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public DonationResponse createDonation(DonationRequest request, MultipartFile image, Long donorId) {
        User donor = userRepository.findById(donorId)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found"));

        String imageUrl = fileStorageService.storeFile(image);

        FoodDonation donation = FoodDonation.builder()
                .donor(donor)
                .foodName(request.getFoodName())
                .category(request.getCategory())
                .description(request.getDescription())
                .quantity(request.getQuantity())
                .unit(request.getUnit())
                .imageUrl(imageUrl)
                .pickupAddress(request.getPickupAddress())
                .pickupCity(request.getPickupCity())
                .pickupState(request.getPickupState())
                .pickupPincode(request.getPickupPincode())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .pickupDeadline(request.getPickupDeadline())
                .status(DonationStatus.AVAILABLE)
                .build();

        donation = donationRepository.save(donation);
        addTracking(donation, DonationStatus.AVAILABLE, "Donation created", donor.getName());
        return toResponse(donation);
    }

    @Transactional
    public DonationResponse updateDonation(Long donationId, DonationRequest request, MultipartFile image, Long donorId) {
        FoodDonation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found"));

        if (!donation.getDonor().getId().equals(donorId)) {
            throw new UnauthorizedException("Not authorized to edit this donation");
        }
        if (donation.getStatus() != DonationStatus.AVAILABLE) {
            throw new BadRequestException("Cannot edit donation that is not in AVAILABLE status");
        }

        donation.setFoodName(request.getFoodName());
        donation.setCategory(request.getCategory());
        donation.setDescription(request.getDescription());
        donation.setQuantity(request.getQuantity());
        donation.setUnit(request.getUnit());
        donation.setPickupAddress(request.getPickupAddress());
        donation.setPickupCity(request.getPickupCity());
        donation.setPickupState(request.getPickupState());
        donation.setPickupPincode(request.getPickupPincode());
        donation.setLatitude(request.getLatitude());
        donation.setLongitude(request.getLongitude());
        donation.setPickupDeadline(request.getPickupDeadline());

        if (image != null && !image.isEmpty()) {
            donation.setImageUrl(fileStorageService.storeFile(image));
        }

        return toResponse(donationRepository.save(donation));
    }

    @Transactional
    public void deleteDonation(Long donationId, Long donorId) {
        FoodDonation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found"));

        if (!donation.getDonor().getId().equals(donorId)) {
            throw new UnauthorizedException("Not authorized to delete this donation");
        }
        if (donation.getStatus() == DonationStatus.CLAIMED || donation.getStatus() == DonationStatus.PICKED_UP) {
            throw new BadRequestException("Cannot delete a claimed or picked-up donation");
        }
        donationRepository.delete(donation);
    }

    public List<DonationResponse> getAvailableDonations(String city, FoodCategory category) {
        LocalDateTime now = LocalDateTime.now();
        List<FoodDonation> donations;

        if (category != null) {
            donations = donationRepository.findByCategoryAndStatusAndPickupDeadlineAfter(
                    category, DonationStatus.AVAILABLE, now);
        } else if (city != null && !city.isBlank()) {
            donations = donationRepository.findAvailableByCity(city, now);
        } else {
            donations = donationRepository.findByStatusAndPickupDeadlineAfter(DonationStatus.AVAILABLE, now);
        }
        return donations.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<DonationResponse> getDonorDonations(Long donorId) {
        return donationRepository.findByDonorId(donorId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public DonationResponse getDonationById(Long id) {
        return toResponse(donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found")));
    }

    public List<DonationResponse> getAllDonations() {
        return donationRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public void addTracking(FoodDonation donation, DonationStatus status, String notes, String updatedBy) {
        DonationTracking tracking = DonationTracking.builder()
                .donation(donation)
                .status(status)
                .notes(notes)
                .updatedBy(updatedBy)
                .build();
        trackingRepository.save(tracking);
    }

    @Scheduled(fixedDelay = 300000) // every 5 minutes
    @Transactional
    public void expireDonations() {
        LocalDateTime now = LocalDateTime.now();
        List<FoodDonation> expiring = donationRepository.findExpiredDonations(DonationStatus.AVAILABLE, now);
        expiring.forEach(d -> {
            d.setStatus(DonationStatus.EXPIRED);
            donationRepository.save(d);
            addTracking(d, DonationStatus.EXPIRED, "Pickup deadline passed", "SYSTEM");
        });
    }

    public DonationResponse toResponse(FoodDonation d) {
        long minutes = ChronoUnit.MINUTES.between(LocalDateTime.now(), d.getPickupDeadline());
        return DonationResponse.builder()
                .id(d.getId())
                .donorId(d.getDonor().getId())
                .donorName(d.getDonor().getName())
                .donorEmail(d.getDonor().getEmail())
                .foodName(d.getFoodName())
                .category(d.getCategory())
                .categoryLabel(d.getCategory().name().replace("_", " "))
                .description(d.getDescription())
                .quantity(d.getQuantity())
                .unit(d.getUnit())
                .imageUrl(d.getImageUrl())
                .pickupAddress(d.getPickupAddress())
                .pickupCity(d.getPickupCity())
                .pickupState(d.getPickupState())
                .pickupPincode(d.getPickupPincode())
                .latitude(d.getLatitude())
                .longitude(d.getLongitude())
                .pickupDeadline(d.getPickupDeadline())
                .status(d.getStatus())
                .qrCode(d.getQrCode())
                .createdAt(d.getCreatedAt())
                .minutesUntilExpiry(Math.max(0, minutes))
                .expired(minutes <= 0)
                .build();
    }
}
