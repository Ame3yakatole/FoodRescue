package com.foodrescue.app.repository;

import com.foodrescue.app.entity.DonationTracking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DonationTrackingRepository extends JpaRepository<DonationTracking, Long> {
    List<DonationTracking> findByDonationIdOrderByTimestampAsc(Long donationId);
}
