package com.foodrescue.app.entity;

import com.foodrescue.app.enums.DonationStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "donation_tracking")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DonationTracking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "donation_id", nullable = false)
    private FoodDonation donation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DonationStatus status;

    @Column(length = 500)
    private String notes;

    private String updatedBy;

    @CreationTimestamp
    private LocalDateTime timestamp;
}
