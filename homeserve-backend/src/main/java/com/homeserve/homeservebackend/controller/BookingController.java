package com.homeserve.homeservebackend.controller;

import com.homeserve.homeservebackend.entity.Booking;
import com.homeserve.homeservebackend.entity.BookingStatus;
import com.homeserve.homeservebackend.entity.ServiceEntity;
import com.homeserve.homeservebackend.entity.User;
import com.homeserve.homeservebackend.service.BookingService;
import com.homeserve.homeservebackend.service.ServiceService;
import com.homeserve.homeservebackend.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;
    private final UserService userService;
    private final ServiceService serviceService;

    public BookingController(
            BookingService bookingService,
            UserService userService,
            ServiceService serviceService) {

        this.bookingService = bookingService;
        this.userService = userService;
        this.serviceService = serviceService;
    }

    // =========================================================
    // CREATE BOOKING
    // =========================================================

    @PostMapping
    public ResponseEntity<?> createBooking(
            @RequestBody Booking booking,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        // Only CUSTOMER can create booking
        if (!"CUSTOMER".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body("Only customers can create bookings");
        }

        // Never trust customerId from frontend
        booking.setCustomerId(user.getId());

        // Provider is selected later by accepting provider
        booking.setProviderId(null);

        return ResponseEntity.ok(
                bookingService.createBooking(booking)
        );
    }

    // =========================================================
    // GET ALL BOOKINGS
    // =========================================================

    @GetMapping
    public ResponseEntity<?> getAllBookings(
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        // -----------------------------------------------------
        // ADMIN → all bookings
        // -----------------------------------------------------

        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    bookingService.getAllBookings()
            );
        }

        // -----------------------------------------------------
        // CUSTOMER → only their bookings
        // -----------------------------------------------------

        if ("CUSTOMER".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    bookingService.getCustomerBookings(
                            user.getId()
                    )
            );
        }

        // -----------------------------------------------------
        // PROVIDER
        // -----------------------------------------------------

        if ("PROVIDER".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    getProviderAvailableBookings(user)
            );
        }

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body("You are not allowed to view bookings");
    }

    // =========================================================
    // GET BOOKING BY ID
    // =========================================================

    @GetMapping("/{id}")
    public ResponseEntity<?> getBookingById(
            @PathVariable Long id,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        Booking booking =
                bookingService.getBookingById(id);

        // -----------------------------------------------------
        // ADMIN → can view any booking
        // -----------------------------------------------------

        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(booking);
        }

        // -----------------------------------------------------
        // CUSTOMER → only their own booking
        // -----------------------------------------------------

        if ("CUSTOMER".equalsIgnoreCase(user.getRole())
                && user.getId().equals(
                booking.getCustomerId())) {

            return ResponseEntity.ok(booking);
        }

        // -----------------------------------------------------
        // PROVIDER
        // -----------------------------------------------------

        if ("PROVIDER".equalsIgnoreCase(user.getRole())) {

            // Already assigned to this provider
            if (user.getId().equals(
                    booking.getProviderId())) {

                return ResponseEntity.ok(booking);
            }

            // Open booking
            if (booking.getProviderId() == null
                    && booking.getStatus()
                    == BookingStatus.PENDING
                    && isProviderMatchingBooking(
                    user,
                    booking)) {

                return ResponseEntity.ok(booking);
            }
        }

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body("You are not allowed to view this booking");
    }

    // =========================================================
    // GET CUSTOMER BOOKINGS
    // =========================================================

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<?> getCustomerBookings(
            @PathVariable Long customerId,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        // ADMIN → any customer's bookings
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    bookingService.getCustomerBookings(
                            customerId
                    )
            );
        }

        // CUSTOMER → only their own bookings
        if ("CUSTOMER".equalsIgnoreCase(user.getRole())
                && user.getId().equals(customerId)) {

            return ResponseEntity.ok(
                    bookingService.getCustomerBookings(
                            customerId
                    )
            );
        }

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body("You are not allowed to view these bookings");
    }

    // =========================================================
    // GET PROVIDER BOOKINGS
    // =========================================================

    @GetMapping("/provider/{providerId}")
    public ResponseEntity<?> getProviderBookings(
            @PathVariable Long providerId,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        // -----------------------------------------------------
        // ADMIN → can view any provider's bookings
        // -----------------------------------------------------

        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    bookingService.getProviderBookings(
                            providerId
                    )
            );
        }

        // -----------------------------------------------------
        // PROVIDER
        // -----------------------------------------------------

        if ("PROVIDER".equalsIgnoreCase(user.getRole())
                && user.getId().equals(providerId)) {

            return ResponseEntity.ok(
                    getProviderAvailableBookings(user)
            );
        }

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body("You are not allowed to view these bookings");
    }

    // =========================================================
    // GET PROVIDER AVAILABLE BOOKINGS
    // =========================================================

    private List<Booking> getProviderAvailableBookings(
            User provider) {

        // Start with bookings already assigned
        List<Booking> result =
                new ArrayList<>(
                        bookingService.getProviderBookings(
                                provider.getId()
                        )
                );

        // Get all pending and unassigned bookings
        List<Booking> openBookings =
                bookingService.getOpenBookings();

        // Add only bookings matching provider category
        for (Booking booking : openBookings) {

            if (isProviderMatchingBooking(
                    provider,
                    booking)) {

                result.add(booking);
            }
        }

        return result;
    }

    // =========================================================
    // CHECK PROVIDER CATEGORY MATCH
    // =========================================================

    private boolean isProviderMatchingBooking(
            User provider,
            Booking booking) {

        // Provider must be a PROVIDER
        if (!"PROVIDER".equalsIgnoreCase(
                provider.getRole())) {

            return false;
        }

        // Provider must have a category
        if (provider.getServiceCategory() == null
                || provider.getServiceCategory().isBlank()) {

            return false;
        }

        // Booking must have a service
        if (booking.getServiceId() == null) {

            return false;
        }

        ServiceEntity service =
                serviceService.getById(
                        booking.getServiceId()
                );

        if (service == null
                || service.getCategory() == null
                || service.getCategory().isBlank()) {

            return false;
        }

        String providerCategory =
                normalizeCategory(
                        provider.getServiceCategory()
                );

        String serviceCategory =
                normalizeCategory(
                        service.getCategory()
                );

        return providerCategory.equals(
                serviceCategory
        );
    }

    // =========================================================
    // NORMALIZE CATEGORY
    // =========================================================

    private String normalizeCategory(String category) {

        if (category == null) {
            return "";
        }

        return category
                .trim()
                .toUpperCase()
                .replace("-", "_")
                .replace(" ", "_");
    }

    // =========================================================
    // UPDATE BOOKING STATUS
    // =========================================================

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam BookingStatus status,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        Booking booking =
                bookingService.getBookingById(id);

        // =====================================================
        // ADMIN
        // =====================================================

        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            return ResponseEntity.ok(
                    bookingService.updateStatus(
                            id,
                            status
                    )
            );
        }

        // =====================================================
        // PROVIDER
        // =====================================================

        if ("PROVIDER".equalsIgnoreCase(user.getRole())) {

            // -------------------------------------------------
            // ACCEPT OPEN BOOKING
            // -------------------------------------------------

            if (booking.getStatus()
                    == BookingStatus.PENDING
                    && booking.getProviderId() == null
                    && status == BookingStatus.ACCEPTED) {

                // Check category
                if (!isProviderMatchingBooking(
                        user,
                        booking)) {

                    return ResponseEntity
                            .status(HttpStatus.FORBIDDEN)
                            .body(
                                    "This booking does not match your service category"
                            );
                }

                // Assign provider and accept
                return ResponseEntity.ok(
                        bookingService.assignProvider(
                                id,
                                user.getId()
                        )
                );
            }

            // -------------------------------------------------
            // REJECT OPEN BOOKING
            // -------------------------------------------------

            if (booking.getStatus()
                    == BookingStatus.PENDING
                    && booking.getProviderId() == null
                    && status == BookingStatus.REJECTED) {

                // Provider can reject only matching jobs
                if (!isProviderMatchingBooking(
                        user,
                        booking)) {

                    return ResponseEntity
                            .status(HttpStatus.FORBIDDEN)
                            .body(
                                    "This booking does not match your service category"
                            );
                }

                /*
                 * Important:
                 * We do not assign providerId when rejecting.
                 * The job remains available for other
                 * matching providers.
                 *
                 * Therefore we simply return a message
                 * instead of changing the booking to REJECTED.
                 */
                return ResponseEntity.ok(
                        "Booking rejected for this provider"
                );
            }

            // -------------------------------------------------
            // ASSIGNED BOOKING
            // -------------------------------------------------

            if (user.getId().equals(
                    booking.getProviderId())) {

                // ACCEPTED → COMPLETED
                if (booking.getStatus()
                        == BookingStatus.ACCEPTED
                        && status
                        == BookingStatus.COMPLETED) {

                    return ResponseEntity.ok(
                            bookingService.updateStatus(
                                    id,
                                    status
                            )
                    );
                }

                // ACCEPTED → CANCELLED
                if (booking.getStatus()
                        == BookingStatus.ACCEPTED
                        && status
                        == BookingStatus.CANCELLED) {

                    return ResponseEntity.ok(
                            bookingService.updateStatus(
                                    id,
                                    status
                            )
                    );
                }
            }

            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body(
                            "Provider is not allowed to perform this status change"
                    );
        }

        // =====================================================
        // CUSTOMER
        // =====================================================

        if ("CUSTOMER".equalsIgnoreCase(user.getRole())
                && user.getId().equals(
                booking.getCustomerId())) {

            // PENDING → CANCELLED
            if (booking.getStatus()
                    == BookingStatus.PENDING
                    && status == BookingStatus.CANCELLED) {

                return ResponseEntity.ok(
                        bookingService.updateStatus(
                                id,
                                status
                        )
                );
            }

            // ACCEPTED → CANCELLED
            if (booking.getStatus()
                    == BookingStatus.ACCEPTED
                    && status == BookingStatus.CANCELLED) {

                return ResponseEntity.ok(
                        bookingService.updateStatus(
                                id,
                                status
                        )
                );
            }

            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body(
                            "Customer is not allowed to perform this status change"
                    );
        }

        // =====================================================
        // OTHER / UNAUTHORIZED
        // =====================================================

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body(
                        "You are not allowed to update this booking"
                );
    }

    // =========================================================
    // DELETE BOOKING
    // =========================================================

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBooking(
            @PathVariable Long id,
            Authentication authentication) {

        User user =
                userService.findByEmail(
                        authentication.getName()
                );

        Booking booking =
                bookingService.getBookingById(id);

        // ADMIN → can delete any booking
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {

            bookingService.deleteBooking(id);

            return ResponseEntity.ok(
                    "Booking deleted successfully"
            );
        }

        // CUSTOMER → own booking only
        if ("CUSTOMER".equalsIgnoreCase(user.getRole())
                && user.getId().equals(
                booking.getCustomerId())) {

            bookingService.deleteBooking(id);

            return ResponseEntity.ok(
                    "Booking deleted successfully"
            );
        }

        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body(
                        "You are not allowed to delete this booking"
                );
    }
}

