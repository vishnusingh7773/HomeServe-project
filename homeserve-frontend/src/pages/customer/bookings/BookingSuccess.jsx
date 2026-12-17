
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingSuccess() {
    const navigate = useNavigate();

    const [booking, setBooking] =
        useState(null);

    // ==================================================
    // LOAD COMPLETED BOOKING
    // ==================================================

    useEffect(() => {
        const savedBooking =
            sessionStorage.getItem(
                "completedBooking"
            );

        if (!savedBooking) {
            return;
        }

        try {
            const parsedBooking =
                JSON.parse(
                    savedBooking
                );

            setBooking(
                parsedBooking
            );

            // ==================================================
            // SAVE BOOKING PERMANENTLY
            // ==================================================

            const existingBookings =
                JSON.parse(
                    localStorage.getItem(
                        "customerBookings"
                    )
                ) || [];

            const bookingId =
                parsedBooking.bookingId ||
                parsedBooking.id;

            const alreadyExists =
                existingBookings.some(
                    (item) => {
                        const itemId =
                            item.bookingId ||
                            item.id;

                        return (
                            String(
                                itemId
                            ) ===
                            String(
                                bookingId
                            )
                        );
                    }
                );

            if (!alreadyExists) {
                const bookingToSave = {
                    ...parsedBooking,

                    // A newly created booking
                    // must wait for provider.
                    status:
                        parsedBooking.status ||
                        "PENDING",

                    paymentStatus:
                        parsedBooking.paymentStatus ||
                        "PAID",

                    createdAt:
                        parsedBooking.createdAt ||
                        new Date().toISOString(),
                };

                localStorage.setItem(
                    "customerBookings",
                    JSON.stringify([
                        bookingToSave,
                        ...existingBookings,
                    ])
                );

                window.dispatchEvent(
                    new Event(
                        "bookingsUpdated"
                    )
                );
            }
        } catch {
            setBooking(null);
        }
    }, []);

    // ==================================================
    // BOOKING NOT FOUND
    // ==================================================

    if (!booking) {
        return (
            <div>
                <h1>
                    Booking Not Found
                </h1>

                <p>
                    No recently completed
                    booking was found.
                </p>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/customer/services"
                        )
                    }
                >
                    Browse Services
                </button>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/customer/bookings"
                        )
                    }
                >
                    My Bookings
                </button>
            </div>
        );
    }

    // ==================================================
    // UI
    // ==================================================

    return (
        <div>
            <h1>
                Booking Confirmed! 🎉
            </h1>

            <p>
                Your service booking has
                been successfully created.
            </p>

            <p>
                Your booking is now
                waiting for provider
                confirmation.
            </p>

            <hr />

            <h2>
                Booking Details
            </h2>

            <p>
                <strong>
                    Booking ID:
                </strong>{" "}
                {booking.bookingId ||
                    booking.id}
            </p>

            <p>
                <strong>
                    Service:
                </strong>{" "}
                {booking.serviceName ||
                    "Service"}
            </p>

            <p>
                <strong>
                    Provider:
                </strong>{" "}
                {booking.providerName ||
                    "Service Provider"}
            </p>

            <p>
                <strong>
                    Date:
                </strong>{" "}
                {booking.date}
            </p>

            <p>
                <strong>
                    Time:
                </strong>{" "}
                {booking.time}
            </p>

            <p>
                <strong>
                    Address:
                </strong>{" "}
                {booking.address}
            </p>

            {booking.notes && (
                <p>
                    <strong>
                        Notes:
                    </strong>{" "}
                    {booking.notes}
                </p>
            )}

            <p>
                <strong>
                    Amount:
                </strong>{" "}
                ₹
                {booking.amount ||
                    booking.price ||
                    0}
            </p>

            <p>
                <strong>
                    Payment Method:
                </strong>{" "}
                {booking.paymentMethod ||
                    "Online Payment"}
            </p>

            <p>
                <strong>
                    Payment Status:
                </strong>{" "}
                {booking.paymentStatus ||
                    "PAID"}
            </p>

            <p>
                <strong>
                    Booking Status:
                </strong>{" "}
                {booking.status ||
                    "PENDING"}
            </p>

            <hr />

            <button
                type="button"
                onClick={() =>
                    navigate(
                        "/customer/bookings"
                    )
                }
            >
                View My Bookings
            </button>

            <button
                type="button"
                onClick={() =>
                    navigate(
                        "/customer/services"
                    )
                }
            >
                Book Another Service
            </button>
        </div>
    );
}

export default BookingSuccess;
