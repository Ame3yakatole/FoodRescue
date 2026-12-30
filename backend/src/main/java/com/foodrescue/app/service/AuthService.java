package com.foodrescue.app.service;

import com.foodrescue.app.dto.request.LoginRequest;
import com.foodrescue.app.dto.request.RegisterRequest;
import com.foodrescue.app.dto.response.AuthResponse;
import com.foodrescue.app.entity.NgoProfile;
import com.foodrescue.app.entity.User;
import com.foodrescue.app.enums.NgoStatus;
import com.foodrescue.app.enums.Role;
import com.foodrescue.app.exception.BadRequestException;
import com.foodrescue.app.repository.NgoProfileRepository;
import com.foodrescue.app.repository.UserRepository;
import com.foodrescue.app.security.JwtUtils;
import com.foodrescue.app.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final NgoProfileRepository ngoProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authManager;
    private final JwtUtils jwtUtils;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .phone(request.getPhone())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .pincode(request.getPincode())
                .enabled(true)
                .build();

        user = userRepository.save(user);

        String ngoStatus = null;
        if (request.getRole() == Role.NGO) {
            NgoProfile profile = NgoProfile.builder()
                    .user(user)
                    .organizationName(request.getOrganizationName() != null
                            ? request.getOrganizationName() : request.getName())
                    .registrationNumber(request.getRegistrationNumber())
                    .description(request.getDescription())
                    .website(request.getWebsite())
                    .contactPerson(request.getContactPerson())
                    .contactPhone(request.getContactPhone() != null
                            ? request.getContactPhone() : request.getPhone())
                    .address(request.getAddress())
                    .city(request.getCity())
                    .state(request.getState())
                    .pincode(request.getPincode())
                    .latitude(request.getLatitude())
                    .longitude(request.getLongitude())
                    .status(NgoStatus.PENDING)
                    .build();
            ngoProfileRepository.save(profile);
            ngoStatus = NgoStatus.PENDING.name();
        }

        UserDetailsImpl userDetails = new UserDetailsImpl(user);
        String token = jwtUtils.generateToken(userDetails);

        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .ngoStatus(ngoStatus)
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        String token = jwtUtils.generateToken(userDetails);

        String ngoStatus = null;
        if (userDetails.getRole().equals("NGO")) {
            ngoStatus = ngoProfileRepository.findByUserId(userDetails.getId())
                    .map(p -> p.getStatus().name())
                    .orElse(null);
        }

        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(userDetails.getId())
                .name(userRepository.findById(userDetails.getId()).map(User::getName).orElse(""))
                .email(userDetails.getUsername())
                .role(userDetails.getRole())
                .ngoStatus(ngoStatus)
                .build();
    }
}
