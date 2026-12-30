package com.foodrescue.app.controller;

import com.foodrescue.app.dto.response.*;
import com.foodrescue.app.enums.NgoStatus;
import com.foodrescue.app.enums.Role;
import com.foodrescue.app.service.DonationService;
import com.foodrescue.app.service.PickupRequestService;
import com.foodrescue.app.service.StatsService;
import com.foodrescue.app.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final DonationService donationService;
    private final PickupRequestService pickupRequestService;
    private final StatsService statsService;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getStats() {
        return ResponseEntity.ok(ApiResponse.success(statsService.getStats()));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers() {
        return ResponseEntity.ok(ApiResponse.success(userService.getAllUsers()));
    }

    @GetMapping("/users/donors")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getDonors() {
        return ResponseEntity.ok(ApiResponse.success(userService.getUsersByRole(Role.DONOR)));
    }

    @GetMapping("/users/ngos")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getNgos() {
        return ResponseEntity.ok(ApiResponse.success(userService.getUsersByRole(Role.NGO)));
    }

    @GetMapping("/ngos/pending")
    public ResponseEntity<ApiResponse<List<NgoProfileResponse>>> getPendingNgos() {
        return ResponseEntity.ok(ApiResponse.success(userService.getNgosByStatus(NgoStatus.PENDING)));
    }

    @GetMapping("/ngos/verified")
    public ResponseEntity<ApiResponse<List<NgoProfileResponse>>> getVerifiedNgos() {
        return ResponseEntity.ok(ApiResponse.success(userService.getNgosByStatus(NgoStatus.VERIFIED)));
    }

    @PostMapping("/ngos/{userId}/verify")
    public ResponseEntity<ApiResponse<NgoProfileResponse>> verifyNgo(
            @PathVariable Long userId,
            @RequestBody Map<String, String> body) {
        boolean approve = "true".equalsIgnoreCase(body.get("approve"));
        String remarks = body.getOrDefault("remarks", "");
        return ResponseEntity.ok(ApiResponse.success(
                approve ? "NGO verified" : "NGO rejected",
                userService.verifyNgo(userId, approve, remarks)));
    }

    @PostMapping("/users/{userId}/toggle-status")
    public ResponseEntity<ApiResponse<Void>> toggleUserStatus(@PathVariable Long userId) {
        userService.toggleUserStatus(userId);
        return ResponseEntity.ok(ApiResponse.success("User status updated", null));
    }

    @GetMapping("/donations")
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getAllDonations() {
        return ResponseEntity.ok(ApiResponse.success(donationService.getAllDonations()));
    }

    @GetMapping("/requests")
    public ResponseEntity<ApiResponse<?>> getAllRequests() {
        // Return all donor requests across all donors (admin view)
        return ResponseEntity.ok(ApiResponse.success(donationService.getAllDonations()));
    }
}
