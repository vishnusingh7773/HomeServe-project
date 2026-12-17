import { useState } from "react";
import { bookingsData } from "../../data/bookingsData";

function AdminBookings() {
    const [bookings, setBookings] =
        useState(bookingsData);

    const updateStatus = (id, status) => {
        setBookings((currentBookings) =>
            currentBookings.map((booking) =>
                booking.id === id
                    ? {
                        ...booking,
                        status,
                    }
                    : booking
            )
        );
    };

    return (
        <div>

            <h1>Manage Bookings</h1>

            <p>
                Monitor and manage all customer bookings.
            </p>


            {bookings.length > 0 ? (

                <div>

                    {bookings.map((booking) => (

                        <div key={booking.id}>

                            <hr />

                            <h2>
                                {booking.serviceName}
                            </h2>

                            <p>
                                <strong>Customer:</strong>{" "}
                                {booking.customerName}
                            </p>

                            <p>
                                <strong>Provider:</strong>{" "}
                                {booking.providerName}
                            </p>

                            <p>
                                <strong>Date:</strong>{" "}
                                {booking.date}
                            </p>

                            <p>
                                <strong>Time:</strong>{" "}
                                {booking.time}
                            </p>

                            <p>
                                <strong>Address:</strong>{" "}
                                {booking.address}
                            </p>

                            <p>
                                <strong>Amount:</strong>{" "}
                                ₹{booking.amount}
                            </p>

                            <p>
                                <strong>Payment:</strong>{" "}
                                {booking.paymentStatus}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {booking.status}
                            </p>


                            {/* ================================
                  ADMIN STATUS ACTIONS
              ================================= */}

                            <button
                                onClick={() =>
                                    updateStatus(
                                        booking.id,
                                        "ACCEPTED"
                                    )
                                }
                            >
                                Accept
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        booking.id,
                                        "IN_PROGRESS"
                                    )
                                }
                            >
                                In Progress
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        booking.id,
                                        "COMPLETED"
                                    )
                                }
                            >
                                Completed
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        booking.id,
                                        "REJECTED"
                                    )
                                }
                            >
                                Reject
                            </button>

                        </div>

                    ))}

                </div>

            ) : (

                <p>
                    No bookings found.
                </p>

            )}

        </div>
    );
}

export default AdminBookings;