package com.foodrescue.app.repository;

import com.foodrescue.app.entity.FoodDonation;
import com.foodrescue.app.enums.DonationStatus;
import com.foodrescue.app.enums.FoodCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import jakarta.persistence.LockModeType;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface FoodDonationRepository extends JpaRepository<FoodDonation, Long> {

    List<FoodDonation> findByDonorId(Long donorId);

    List<FoodDonation> findByStatus(DonationStatus status);

    List<FoodDonation> findByStatusAndPickupDeadlineAfter(DonationStatus status, LocalDateTime deadline);

    List<FoodDonation> findByCategoryAndStatusAndPickupDeadlineAfter(
            FoodCategory category, DonationStatus status, LocalDateTime deadline);

    @Query("SELECT f FROM FoodDonation f WHERE f.status = 'AVAILABLE' AND f.pickupDeadline > :now " +
           "AND (:city IS NULL OR LOWER(f.pickupCity) LIKE LOWER(CONCAT('%', :city, '%')))")
    List<FoodDonation> findAvailableByCity(@Param("city") String city, @Param("now") LocalDateTime now);

    @Query("SELECT f FROM FoodDonation f WHERE f.status = :status AND f.pickupDeadline <= :now")
    List<FoodDonation> findExpiredDonations(@Param("status") DonationStatus status, @Param("now") LocalDateTime now);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT f FROM FoodDonation f WHERE f.id = :id")
    Optional<FoodDonation> findByIdWithLock(@Param("id") Long id);

    long countByStatus(DonationStatus status);

    long countByDonorId(Long donorId);

    @Query("SELECT SUM(f.quantity) FROM FoodDonation f WHERE f.status IN ('PICKED_UP', 'DELIVERED')")
    Double sumRescuedQuantity();

    @Query("SELECT SUM(f.quantity) FROM FoodDonation f WHERE f.status = 'AVAILABLE' AND f.pickupDeadline > :now")
    Double sumAvailableQuantity(@Param("now") LocalDateTime now);
}
