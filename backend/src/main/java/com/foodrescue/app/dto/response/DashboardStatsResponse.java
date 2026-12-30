package com.foodrescue.app.dto.response;

import lombok.Builder;
import lombok.Data;

@Data @Builder
public class DashboardStatsResponse {
    private long totalDonations;
    private long completedDonations;
    private long availableDonations;
    private long totalDonors;
    private long totalNgos;
    private long verifiedNgos;
    private long pendingNgos;
    private long totalRequests;
    private long pendingRequests;
    private Double totalQuantityRescued;
    private Double availableQuantity;
    private long estimatedMeals;
    private double mealConversionFactor;
}
