package com.foodrescue.app.repository;

import com.foodrescue.app.entity.NgoProfile;
import com.foodrescue.app.enums.NgoStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NgoProfileRepository extends JpaRepository<NgoProfile, Long> {
    Optional<NgoProfile> findByUserId(Long userId);
    List<NgoProfile> findByStatus(NgoStatus status);
    long countByStatus(NgoStatus status);
}
