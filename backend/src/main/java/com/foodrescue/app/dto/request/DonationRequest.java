package com.foodrescue.app.dto.request;

import com.foodrescue.app.enums.FoodCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DonationRequest {

    @NotBlank private String foodName;

    @NotNull private FoodCategory category;

    private String description;

    @NotNull @Positive private Double quantity;

    @NotBlank private String unit;

    @NotBlank private String pickupAddress;

    private String pickupCity;
    private String pickupState;
    private String pickupPincode;

    private Double latitude;
    private Double longitude;

    @NotNull private LocalDateTime pickupDeadline;
}
