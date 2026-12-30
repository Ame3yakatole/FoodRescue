package com.foodrescue.app.dto.response;

import com.foodrescue.app.enums.RequestStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data @Builder
public class PickupRequestResponse {
    private Long id;
    private Long donationId;
    private String donationName;
    private Long ngoId;
    private String ngoName;
    private String ngoEmail;
    private String organizationName;
    private RequestStatus status;
    private String message;
    private String donorRemarks;
    private String qrCode;
    private LocalDateTime requestedAt;
    private LocalDateTime respondedAt;
    private LocalDateTime createdAt;
    private DonationResponse donation;
}
