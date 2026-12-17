
 package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.entity.Booking;
import com.homeserve.homeservebackend.entity.BookingStatus;
import com.homeserve.homeservebackend.entity.ServiceEntity;
import com.homeserve.homeservebackend.entity.User;
import com.homeserve.homeservebackend.repository.BookingRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserService userService;
    private final ServiceService serviceService;

    public BookingService(
            BookingRepository bookingRepository,
            UserService userService,
            ServiceService serviceService) {

        this.bookingRepository = bookingRepository;
        this.userService = userService;
        this.serviceService = serviceService;
    }

    // ==========================================
    // CREATE BOOKING
    // ==========================================

    public Booking createBooking(Booking booking) {

        // Provider is NOT selected during booking.
        // The booking will be assigned later when
        // a matching provider accepts it.
        booking.setProviderId(null);

        // Validate service ID
        if (booking.getServiceId() == null) {
            throw new RuntimeException("Service ID is required");
        }

        // Find selected service
        ServiceEntity service =
                serviceService.getById(booking.getServiceId());

        // Check service availability
        if (!service.isAvailable()) {
            throw new RuntimeException(
                    "Selected service is not available"
            );
        }

        // Set price from service
        booking.setPrice(service.getPrice());

        // New booking always starts as PENDING
        booking.setStatus(BookingStatus.PENDING);

        return bookingRepository.save(booking);
    }

    // ==========================================
    // GET ALL BOOKINGS
    // ==========================================

    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    // ==========================================
    // GET BOOKING BY ID
    // ==========================================

    public Booking getBookingById(Long id) {

        return bookingRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Booking not found"
                        ));
    }

    // ==========================================
    // GET CUSTOMER BOOKINGS
    // ==========================================

    public List<Booking> getCustomerBookings(
            Long customerId) {

        return bookingRepository.findByCustomerId(
                customerId
        );
    }

    // ==========================================
    // GET PROVIDER BOOKINGS
    // ==========================================

    public List<Booking> getProviderBookings(
            Long providerId) {

        return bookingRepository.findByProviderId(
                providerId
        );
    }

    // ==========================================
    // GET OPEN BOOKINGS
    // ==========================================

    public List<Booking> getOpenBookings() {

        return bookingRepository
                .findByStatusAndProviderIdIsNull(
                        BookingStatus.PENDING
                );
    }

    // ==========================================
    // ASSIGN PROVIDER
    // ==========================================

    public Booking assignProvider(
            Long bookingId,
            Long providerId) {

        // Find booking
        Booking booking = getBookingById(bookingId);

        // Booking must be PENDING
        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new RuntimeException(
                    "Only pending bookings can be accepted"
            );
        }

        // Booking must not already have a provider
        if (booking.getProviderId() != null) {
            throw new RuntimeException(
                    "Booking is already assigned to a provider"
            );
        }

        // Find provider
        User provider = userService.findById(providerId);

        // Check provider role
        if (!"PROVIDER".equalsIgnoreCase(
                provider.getRole())) {

            throw new RuntimeException(
                    "Selected user is not a provider"
            );
        }

        // Assign provider
        booking.setProviderId(providerId);

        // Change booking status
        booking.setStatus(BookingStatus.ACCEPTED);

        return bookingRepository.save(booking);
    }

    // ==========================================
    // UPDATE STATUS
    // ==========================================

    public Booking updateStatus(
            Long id,
            BookingStatus newStatus) {

        Booking booking = getBookingById(id);

        BookingStatus currentStatus =
                booking.getStatus();

        // ==========================================
        // PENDING
        // ==========================================

        if (currentStatus == BookingStatus.PENDING) {

            // PENDING can only be cancelled or rejected
            // here.
            //
            // ACCEPTED is handled by assignProvider()
            // because we need to assign the provider ID.

            if (newStatus == BookingStatus.REJECTED
                    || newStatus == BookingStatus.CANCELLED) {

                booking.setStatus(newStatus);

                return bookingRepository.save(booking);
            }

            throw new RuntimeException(
                    "Invalid status change from PENDING to "
                            + newStatus
            );
        }

        // ==========================================
        // ACCEPTED
        // ==========================================

        if (currentStatus == BookingStatus.ACCEPTED) {

            if (newStatus == BookingStatus.COMPLETED
                    || newStatus == BookingStatus.CANCELLED) {

                booking.setStatus(newStatus);

                return bookingRepository.save(booking);
            }

            throw new RuntimeException(
                    "Invalid status change from ACCEPTED to "
                            + newStatus
            );
        }

        // ==========================================
        // FINAL STATUSES
        // ==========================================

        if (currentStatus == BookingStatus.REJECTED
                || currentStatus == BookingStatus.CANCELLED
                || currentStatus == BookingStatus.COMPLETED) {

            throw new RuntimeException(
                    "Booking is already in a final status: "
                            + currentStatus
            );
        }

        throw new RuntimeException(
                "Invalid booking status"
        );
    }

    // ==========================================
    // DELETE BOOKING
    // ==========================================

    public void deleteBooking(Long id) {

        if (!bookingRepository.existsById(id)) {

            throw new RuntimeException(
                    "Booking not found"
            );
        }

        bookingRepository.deleteById(id);
    }

}
