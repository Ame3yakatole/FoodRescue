package com.foodrescue.app.service;

import com.foodrescue.app.dto.response.NgoProfileResponse;
import com.foodrescue.app.dto.response.UserResponse;
import com.foodrescue.app.entity.NgoProfile;
import com.foodrescue.app.entity.User;
import com.foodrescue.app.enums.NgoStatus;
import com.foodrescue.app.enums.Role;
import com.foodrescue.app.exception.BadRequestException;
import com.foodrescue.app.exception.ResourceNotFoundException;
import com.foodrescue.app.repository.NgoProfileRepository;
import com.foodrescue.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final NgoProfileRepository ngoProfileRepository;

    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return toResponse(user);
    }

    public List<UserResponse> getUsersByRole(Role role) {
        return userRepository.findByRole(role).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public NgoProfileResponse verifyNgo(Long ngoUserId, boolean approve, String remarks) {
        NgoProfile profile = ngoProfileRepository.findByUserId(ngoUserId)
                .orElseThrow(() -> new ResourceNotFoundException("NGO profile not found"));

        if (profile.getStatus() != NgoStatus.PENDING) {
            throw new BadRequestException("NGO is already " + profile.getStatus().name().toLowerCase());
        }

        profile.setStatus(approve ? NgoStatus.VERIFIED : NgoStatus.REJECTED);
        profile.setAdminRemarks(remarks);
        return toNgoResponse(ngoProfileRepository.save(profile));
    }

    public List<NgoProfileResponse> getNgosByStatus(NgoStatus status) {
        return ngoProfileRepository.findByStatus(status).stream()
                .map(this::toNgoResponse).collect(Collectors.toList());
    }

    public NgoProfileResponse getNgoProfile(Long userId) {
        NgoProfile profile = ngoProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("NGO profile not found"));
        return toNgoResponse(profile);
    }

    @Transactional
    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
    }

    private UserResponse toResponse(User user) {
        NgoProfileResponse ngoProfile = null;
        if (user.getRole() == Role.NGO) {
            ngoProfile = ngoProfileRepository.findByUserId(user.getId())
                    .map(this::toNgoResponse).orElse(null);
        }
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .phone(user.getPhone())
                .address(user.getAddress())
                .city(user.getCity())
                .state(user.getState())
                .pincode(user.getPincode())
                .enabled(user.isEnabled())
                .createdAt(user.getCreatedAt())
                .ngoProfile(ngoProfile)
                .build();
    }

    private NgoProfileResponse toNgoResponse(NgoProfile p) {
        return NgoProfileResponse.builder()
                .id(p.getId())
                .userId(p.getUser().getId())
                .organizationName(p.getOrganizationName())
                .registrationNumber(p.getRegistrationNumber())
                .description(p.getDescription())
                .website(p.getWebsite())
                .contactPerson(p.getContactPerson())
                .contactPhone(p.getContactPhone())
                .address(p.getAddress())
                .city(p.getCity())
                .state(p.getState())
                .pincode(p.getPincode())
                .latitude(p.getLatitude())
                .longitude(p.getLongitude())
                .status(p.getStatus())
                .adminRemarks(p.getAdminRemarks())
                .build();
    }
}
