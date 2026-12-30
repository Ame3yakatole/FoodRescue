package com.foodrescue.app.dto.response;

import com.foodrescue.app.enums.DonationStatus;
import com.foodrescue.app.enums.FoodCategory;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data @Builder
public class DonationResponse {
    private Long id;
    private Long donorId;
    private String donorName;
    private String donorEmail;
    private String foodName;
    private FoodCategory category;
    private String categoryLabel;
    private String description;
    private Double quantity;
    private String unit;
    private String imageUrl;
    private String pickupAddress;
    private String pickupCity;
    private String pickupState;
    private String pickupPincode;
    private Double latitude;
    private Double longitude;
    private LocalDateTime pickupDeadline;
    private DonationStatus status;
    private String qrCode;
    private LocalDateTime createdAt;
    private long minutesUntilExpiry;
    private boolean expired;
}
