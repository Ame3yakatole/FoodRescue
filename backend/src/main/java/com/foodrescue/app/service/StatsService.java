package com.foodrescue.app.service;

import com.foodrescue.app.dto.response.DashboardStatsResponse;
import com.foodrescue.app.enums.DonationStatus;
import com.foodrescue.app.enums.NgoStatus;
import com.foodrescue.app.enums.RequestStatus;
import com.foodrescue.app.enums.Role;
import com.foodrescue.app.repository.FoodDonationRepository;
import com.foodrescue.app.repository.NgoProfileRepository;
import com.foodrescue.app.repository.PickupRequestRepository;
import com.foodrescue.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final UserRepository userRepository;
    private final FoodDonationRepository donationRepository;
    private final PickupRequestRepository requestRepository;
    private final NgoProfileRepository ngoProfileRepository;

    @Value("${app.meal.conversion.factor}")
    private double mealConversionFactor;

    public DashboardStatsResponse getStats() {
        long total = donationRepository.count();
        long completed = donationRepository.countByStatus(DonationStatus.DELIVERED);
        long available = donationRepository.countByStatus(DonationStatus.AVAILABLE);
        long donors = userRepository.countByRole(Role.DONOR);
        long ngos = userRepository.countByRole(Role.NGO);
        long verified = ngoProfileRepository.countByStatus(NgoStatus.VERIFIED);
        long pending = ngoProfileRepository.countByStatus(NgoStatus.PENDING);
        long requests = requestRepository.count();
        long pendingReqs = requestRepository.countByStatus(RequestStatus.PENDING);

        Double rescued = donationRepository.sumRescuedQuantity();
        if (rescued == null) rescued = 0.0;

        Double avail = donationRepository.sumAvailableQuantity(LocalDateTime.now());
        if (avail == null) avail = 0.0;

        long meals = Math.round(rescued * mealConversionFactor);

        return DashboardStatsResponse.builder()
                .totalDonations(total)
                .completedDonations(completed)
                .availableDonations(available)
                .totalDonors(donors)
                .totalNgos(ngos)
                .verifiedNgos(verified)
                .pendingNgos(pending)
                .totalRequests(requests)
                .pendingRequests(pendingReqs)
                .totalQuantityRescued(rescued)
                .availableQuantity(avail)
                .estimatedMeals(meals)
                .mealConversionFactor(mealConversionFactor)
                .build();
    }
}
