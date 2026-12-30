package com.foodrescue.app.repository;

import com.foodrescue.app.entity.PickupRequest;
import com.foodrescue.app.enums.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PickupRequestRepository extends JpaRepository<PickupRequest, Long> {

    List<PickupRequest> findByNgoId(Long ngoId);

    List<PickupRequest> findByDonationId(Long donationId);

    List<PickupRequest> findByDonationIdAndStatus(Long donationId, RequestStatus status);

    Optional<PickupRequest> findByDonationIdAndNgoId(Long donationId, Long ngoId);

    boolean existsByDonationIdAndNgoId(Long donationId, Long ngoId);

    @Query("SELECT pr FROM PickupRequest pr WHERE pr.donation.donor.id = :donorId")
    List<PickupRequest> findByDonorId(@Param("donorId") Long donorId);

    @Query("SELECT pr FROM PickupRequest pr WHERE pr.donation.donor.id = :donorId AND pr.status = :status")
    List<PickupRequest> findByDonorIdAndStatus(@Param("donorId") Long donorId, @Param("status") RequestStatus status);

    long countByStatus(RequestStatus status);
}
