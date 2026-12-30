package com.foodrescue.app.dto.request;

import com.foodrescue.app.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank private String name;

    @Email @NotBlank private String email;

    @NotBlank private String password;

    @NotNull private Role role;

    private String phone;
    private String address;
    private String city;
    private String state;
    private String pincode;

    // NGO-specific fields
    private String organizationName;
    private String registrationNumber;
    private String description;
    private String website;
    private String contactPerson;
    private String contactPhone;
    private Double latitude;
    private Double longitude;
}
