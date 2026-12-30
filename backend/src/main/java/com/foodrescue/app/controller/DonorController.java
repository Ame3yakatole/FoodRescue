package com.foodrescue.app.controller;

import com.foodrescue.app.dto.request.DonationRequest;
import com.foodrescue.app.dto.response.ApiResponse;
import com.foodrescue.app.dto.response.DonationResponse;
import com.foodrescue.app.dto.response.PickupRequestResponse;
import com.foodrescue.app.dto.response.UserResponse;
import com.foodrescue.app.security.UserDetailsImpl;
import com.foodrescue.app.service.DonationService;
import com.foodrescue.app.service.PickupRequestService;
import com.foodrescue.app.service.StatsService;
import com.foodrescue.app.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/donor")
@RequiredArgsConstructor
@PreAuthorize("hasRole('DONOR')")
public class DonorController {

    private final DonationService donationService;
    private final PickupRequestService pickupRequestService;
    private final UserService userService;
    private final StatsService statsService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile(@AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(userService.getUserById(user.getId())));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<?>> getStats(@AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(statsService.getStats()));
    }

    @PostMapping(value = "/donations", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<DonationResponse>> createDonation(
            @Valid @RequestPart("donation") DonationRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Donation created",
                donationService.createDonation(request, image, user.getId())));
    }

    @PutMapping(value = "/donations/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<DonationResponse>> updateDonation(
            @PathVariable Long id,
            @Valid @RequestPart("donation") DonationRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Donation updated",
                donationService.updateDonation(id, request, image, user.getId())));
    }

    @DeleteMapping("/donations/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDonation(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetailsImpl user) {
        donationService.deleteDonation(id, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Donation deleted", null));
    }

    @GetMapping("/donations")
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getMyDonations(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getDonorDonations(user.getId())));
    }

    @GetMapping("/donations/{id}")
    public ResponseEntity<ApiResponse<DonationResponse>> getDonation(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getDonationById(id)));
    }

    @GetMapping("/requests")
    public ResponseEntity<ApiResponse<List<PickupRequestResponse>>> getIncomingRequests(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success(pickupRequestService.getDonorRequests(user.getId())));
    }

    @GetMapping("/donations/{donationId}/requests")
    public ResponseEntity<ApiResponse<List<PickupRequestResponse>>> getDonationRequests(@PathVariable Long donationId) {
        return ResponseEntity.ok(ApiResponse.success(pickupRequestService.getDonationRequests(donationId)));
    }

    @PostMapping("/requests/{requestId}/approve")
    public ResponseEntity<ApiResponse<PickupRequestResponse>> approveRequest(
            @PathVariable Long requestId,
            @RequestParam(defaultValue = "") String remarks,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Request approved",
                pickupRequestService.respondToRequest(requestId, true, remarks, user.getId())));
    }

    @PostMapping("/requests/{requestId}/reject")
    public ResponseEntity<ApiResponse<PickupRequestResponse>> rejectRequest(
            @PathVariable Long requestId,
            @RequestParam(defaultValue = "") String remarks,
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(ApiResponse.success("Request rejected",
                pickupRequestService.respondToRequest(requestId, false, remarks, user.getId())));
    }
}
