package com.foodrescue.app.dto.response;

import com.foodrescue.app.enums.NgoStatus;
import lombok.Builder;
import lombok.Data;

@Data @Builder
public class NgoProfileResponse {
    private Long id;
    private Long userId;
    private String organizationName;
    private String registrationNumber;
    private String description;
    private String website;
    private String contactPerson;
    private String contactPhone;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private Double latitude;
    private Double longitude;
    private NgoStatus status;
    private String adminRemarks;
}
