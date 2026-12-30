package com.foodrescue.app.controller;

import com.foodrescue.app.dto.request.PickupRequestDto;
import com.foodrescue.app.dto.response.*;
import com.foodrescue.app.enums.FoodCategory;
import com.foodrescue.app.repository.DonationTrackingRepository;
import com.foodrescue.app.security.UserDetailsImpl;
import com.foodrescue.app.service.DonationService;
import com.foodrescue.app.service.PickupRequestService;
import com.foodrescue.app.service.StatsService;
import com.foodrescue.app.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ngo")
@RequiredArgsConstructor
@PreAuthorize("hasRole('NGO')")
public class NgoController {

    private final DonationService donationService;
    private final PickupRequestService pickupRequestService;
    private final UserService userService;
    private final StatsService statsService;
    private final DonationTrackingRepository trackingRepository;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile(@AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(userService.getUserById(user.getId())));
    }

    @GetMapping("/ngo-profile")
    public ResponseEntity<ApiResponse<NgoProfileResponse>> getNgoProfile(@AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(userService.getNgoProfile(user.getId())));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<?>> getStats() {
        return ResponseEntity.ok(ApiResponse.success(statsService.getStats()));
    }

    @GetMapping("/donations/available")
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getAvailable(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) FoodCategory category) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getAvailableDonations(city, category)));
    }

    @GetMapping("/donations/{id}")
    public ResponseEntity<ApiResponse<DonationResponse>> getDonation(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getDonationById(id)));
    }

    @PostMapping("/donations/{donationId}/request")
    public ResponseEntity<ApiResponse<PickupRequestResponse>> requestPickup(
            @PathVariable Long donationId,
            @RequestBody(required = false) PickupRequestDto dto,
            @AuthenticationPrincipal UserDetailsImpl user) {
        String msg = dto != null ? dto.getMessage() : "";
        return ResponseEntity.ok(ApiResponse.success("Pickup requested",
                pickupRequestService.createRequest(donationId, user.getId(), msg)));
    }

    @GetMapping("/requests")
    public ResponseEntity<ApiResponse<List<PickupRequestResponse>>> getMyRequests(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(pickupRequestService.getNgoRequests(user.getId())));
    }

    @PostMapping("/pickup/verify")
    public ResponseEntity<ApiResponse<PickupRequestResponse>> verifyPickup(
            @RequestParam String qrCode,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Pickup verified",
                pickupRequestService.verifyQrPickup(qrCode, user.getId())));
    }

    @PostMapping("/requests/{requestId}/delivered")
    public ResponseEntity<ApiResponse<PickupRequestResponse>> confirmDelivery(
            @PathVariable Long requestId,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Delivery confirmed",
                pickupRequestService.confirmDelivery(requestId, user.getId())));
    }

    @GetMapping("/donations/{donationId}/tracking")
    public ResponseEntity<ApiResponse<List<TrackingResponse>>> getTracking(@PathVariable Long donationId) {
        List<TrackingResponse> tracking = trackingRepository
                .findByDonationIdOrderByTimestampAsc(donationId)
                .stream()
                .map(t -> TrackingResponse.builder()
                        .id(t.getId())
                        .donationId(donationId)
                        .status(t.getStatus())
                        .notes(t.getNotes())
                        .updatedBy(t.getUpdatedBy())
                        .timestamp(t.getTimestamp())
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success(tracking));
    }
}
