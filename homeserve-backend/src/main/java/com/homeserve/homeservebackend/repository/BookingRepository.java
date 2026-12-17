
        package com.homeserve.homeservebackend.repository;

import com.homeserve.homeservebackend.entity.Booking;
import com.homeserve.homeservebackend.entity.BookingStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository
        extends JpaRepository<Booking, Long> {

    // Customer's bookings
    List<Booking> findByCustomerId(Long customerId);

    // Provider's assigned bookings
    List<Booking> findByProviderId(Long providerId);

    // Bookings by status
    List<Booking> findByStatus(BookingStatus status);

    // Pending bookings that are not assigned to any provider
    List<Booking> findByStatusAndProviderIdIsNull(
            BookingStatus status
    );
}

