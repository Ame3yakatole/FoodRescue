package com.foodrescue.app.dto.response;

import com.foodrescue.app.enums.Role;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data @Builder
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private boolean enabled;
    private LocalDateTime createdAt;
    private NgoProfileResponse ngoProfile;
}
