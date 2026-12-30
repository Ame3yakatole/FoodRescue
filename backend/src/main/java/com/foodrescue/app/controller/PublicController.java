package com.foodrescue.app.controller;

import com.foodrescue.app.dto.response.ApiResponse;
import com.foodrescue.app.dto.response.DashboardStatsResponse;
import com.foodrescue.app.dto.response.DonationResponse;
import com.foodrescue.app.enums.FoodCategory;
import com.foodrescue.app.service.DonationService;
import com.foodrescue.app.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations/public")
@RequiredArgsConstructor
public class PublicController {

    private final DonationService donationService;
    private final StatsService statsService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getAvailable(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) FoodCategory category) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getAvailableDonations(city, category)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DonationResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(donationService.getDonationById(id)));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getStats() {
        return ResponseEntity.ok(ApiResponse.success(statsService.getStats()));
    }
}
