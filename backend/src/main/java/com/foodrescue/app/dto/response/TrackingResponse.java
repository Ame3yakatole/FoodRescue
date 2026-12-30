package com.foodrescue.app.dto.response;

import com.foodrescue.app.enums.DonationStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data @Builder
public class TrackingResponse {
    private Long id;
    private Long donationId;
    private DonationStatus status;
    private String notes;
    private String updatedBy;
    private LocalDateTime timestamp;
}
