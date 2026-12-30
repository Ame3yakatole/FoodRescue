package com.foodrescue.app.config;

import com.foodrescue.app.entity.FoodDonation;
import com.foodrescue.app.entity.NgoProfile;
import com.foodrescue.app.entity.User;
import com.foodrescue.app.enums.*;
import com.foodrescue.app.repository.FoodDonationRepository;
import com.foodrescue.app.repository.NgoProfileRepository;
import com.foodrescue.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final NgoProfileRepository ngoProfileRepository;
    private final FoodDonationRepository donationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        log.info("Seeding database...");

        // Admin
        User admin = userRepository.save(User.builder()
                .name("Admin User").email("admin@foodrescue.com")
                .password(passwordEncoder.encode("admin123"))
                .role(Role.ADMIN).phone("9999999999")
                .city("Mumbai").state("Maharashtra").enabled(true).build());

        // Donors
        User donor1 = userRepository.save(User.builder()
                .name("Spice Garden Restaurant").email("donor@foodrescue.com")
                .password(passwordEncoder.encode("donor123"))
                .role(Role.DONOR).phone("9876543210")
                .address("123 MG Road").city("Mumbai").state("Maharashtra").pincode("400001").enabled(true).build());

        User donor2 = userRepository.save(User.builder()
                .name("Royal Caterers").email("caterer@foodrescue.com")
                .password(passwordEncoder.encode("donor123"))
                .role(Role.DONOR).phone("9876543211")
                .address("45 Park Street").city("Pune").state("Maharashtra").pincode("411001").enabled(true).build());

        // NGOs
        User ngo1User = userRepository.save(User.builder()
                .name("Ravi Kumar").email("ngo@foodrescue.com")
                .password(passwordEncoder.encode("ngo123"))
                .role(Role.NGO).phone("9123456789")
                .address("12 Gandhi Nagar").city("Mumbai").state("Maharashtra").pincode("400002").enabled(true).build());

        User ngo2User = userRepository.save(User.builder()
                .name("Priya Sharma").email("ngo2@foodrescue.com")
                .password(passwordEncoder.encode("ngo123"))
                .role(Role.NGO).phone("9123456780")
                .address("56 Nehru Road").city("Pune").state("Maharashtra").pincode("411002").enabled(true).build());

        User ngo3User = userRepository.save(User.builder()
                .name("Amit Patel").email("ngo3@foodrescue.com")
                .password(passwordEncoder.encode("ngo123"))
                .role(Role.NGO).phone("9123456781")
                .address("78 Bose Street").city("Nagpur").state("Maharashtra").pincode("440001").enabled(true).build());

        // NGO Profiles
        ngoProfileRepository.save(NgoProfile.builder()
                .user(ngo1User).organizationName("Hope Foundation")
                .registrationNumber("NGO/MH/2020/001").description("Feeding the underprivileged since 2010")
                .contactPerson("Ravi Kumar").contactPhone("9123456789")
                .address("12 Gandhi Nagar").city("Mumbai").state("Maharashtra").pincode("400002")
                .latitude(19.0760).longitude(72.8777).status(NgoStatus.VERIFIED).build());

        ngoProfileRepository.save(NgoProfile.builder()
                .user(ngo2User).organizationName("Annapurna Trust")
                .registrationNumber("NGO/MH/2021/045").description("Zero hunger mission - Pune chapter")
                .contactPerson("Priya Sharma").contactPhone("9123456780")
                .address("56 Nehru Road").city("Pune").state("Maharashtra").pincode("411002")
                .latitude(18.5204).longitude(73.8567).status(NgoStatus.VERIFIED).build());

        ngoProfileRepository.save(NgoProfile.builder()
                .user(ngo3User).organizationName("Green Earth NGO")
                .registrationNumber("NGO/MH/2022/112").description("Food and environment sustainability")
                .contactPerson("Amit Patel").contactPhone("9123456781")
                .address("78 Bose Street").city("Nagpur").state("Maharashtra").pincode("440001")
                .latitude(21.1458).longitude(79.0882).status(NgoStatus.PENDING).build());

        // Donations
        donationRepository.save(FoodDonation.builder()
                .donor(donor1).foodName("Biryani & Curry")
                .category(FoodCategory.COOKED_FOOD).description("Fresh biryani and mixed vegetable curry, serves 50")
                .quantity(25.0).unit("kg").pickupAddress("123 MG Road, Colaba")
                .pickupCity("Mumbai").pickupState("Maharashtra").pickupPincode("400001")
                .latitude(18.9220).longitude(72.8347)
                .pickupDeadline(LocalDateTime.now().plusHours(4))
                .status(DonationStatus.AVAILABLE).build());

        donationRepository.save(FoodDonation.builder()
                .donor(donor1).foodName("Fresh Bread Loaves")
                .category(FoodCategory.BAKERY).description("Freshly baked bread, 50 loaves available")
                .quantity(15.0).unit("kg").pickupAddress("123 MG Road, Colaba")
                .pickupCity("Mumbai").pickupState("Maharashtra").pickupPincode("400001")
                .latitude(18.9220).longitude(72.8347)
                .pickupDeadline(LocalDateTime.now().plusHours(6))
                .status(DonationStatus.AVAILABLE).build());

        donationRepository.save(FoodDonation.builder()
                .donor(donor2).foodName("Wedding Feast Surplus")
                .category(FoodCategory.COOKED_FOOD).description("Dal makhani, paneer, rice from wedding event")
                .quantity(40.0).unit("kg").pickupAddress("45 Park Street, Shivajinagar")
                .pickupCity("Pune").pickupState("Maharashtra").pickupPincode("411001")
                .latitude(18.5204).longitude(73.8567)
                .pickupDeadline(LocalDateTime.now().plusHours(3))
                .status(DonationStatus.AVAILABLE).build());

        donationRepository.save(FoodDonation.builder()
                .donor(donor2).foodName("Mixed Fruits Basket")
                .category(FoodCategory.FRUITS).description("Assorted seasonal fruits, slightly overripe but fresh")
                .quantity(10.0).unit("kg").pickupAddress("45 Park Street, Shivajinagar")
                .pickupCity("Pune").pickupState("Maharashtra").pickupPincode("411001")
                .latitude(18.5204).longitude(73.8567)
                .pickupDeadline(LocalDateTime.now().plusHours(8))
                .status(DonationStatus.AVAILABLE).build());

        donationRepository.save(FoodDonation.builder()
                .donor(donor1).foodName("Rice & Dal")
                .category(FoodCategory.COOKED_FOOD).description("Plain rice and toor dal, serves 30 people")
                .quantity(18.0).unit("kg").pickupAddress("123 MG Road, Colaba")
                .pickupCity("Mumbai").pickupState("Maharashtra").pickupPincode("400001")
                .latitude(18.9220).longitude(72.8347)
                .pickupDeadline(LocalDateTime.now().plusDays(1))
                .status(DonationStatus.AVAILABLE).build());

        log.info("Database seeded successfully.");
        log.info("Admin: admin@foodrescue.com / admin123");
        log.info("Donor: donor@foodrescue.com / donor123");
        log.info("NGO (verified): ngo@foodrescue.com / ngo123");
    }
}
