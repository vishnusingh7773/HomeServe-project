package com.homeserve.homeservebackend.repository;

import com.homeserve.homeservebackend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByProviderId(Long providerId);

    List<Review> findByCustomerId(Long customerId);

    boolean existsByBookingId(Long bookingId);
}
