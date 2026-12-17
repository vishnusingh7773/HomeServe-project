
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { bookingsData } from "../../data/bookingsData";
import StatCard from "../../components/common/StatCard";

function CustomerDashboard() {
    const navigate = useNavigate();
    const { user } = useAuth();

    // ==================================================
    // GET CUSTOMER BOOKINGS
    // ==================================================

    const customerBookings =
        bookingsData.filter(
            (booking) =>
                booking.customerId === user?.id
        );

    // ==================================================
    // BOOKING STATISTICS
    // ==================================================

    const pendingBookings =
        customerBookings.filter(
            (booking) =>
                booking.status === "PENDING"
        ).length;

    const completedBookings =
        customerBookings.filter(
            (booking) =>
                booking.status === "COMPLETED"
        ).length;

    return (
        <div>

            {/* ==================================================
                WELCOME
            ================================================== */}

            <h1>
                Welcome,{" "}
                {user?.name || "Customer"} 👋
            </h1>

            <p>
                Manage your home services
                from one place.
            </p>


            {/* ==================================================
                STATISTICS
            ================================================== */}

            <section>
                <StatCard
                    title="Total Bookings"
                    value={
                        customerBookings.length
                    }
                />

                <StatCard
                    title="Pending"
                    value={
                        pendingBookings
                    }
                />

                <StatCard
                    title="Completed"
                    value={
                        completedBookings
                    }
                />
            </section>


            {/* ==================================================
                QUICK ACTIONS
            ================================================== */}

            <section>
                <h2>
                    Quick Actions
                </h2>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/customer/services"
                        )
                    }
                >
                    Find a Service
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

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/customer/profile"
                        )
                    }
                >
                    My Profile
                </button>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/customer/notifications"
                        )
                    }
                >
                    Notifications
                </button>
            </section>


            {/* ==================================================
                RECENT BOOKINGS
            ================================================== */}

            <section>
                <h2>
                    Recent Bookings
                </h2>

                {customerBookings.length > 0 ? (
                    customerBookings
                        .slice(0, 5)
                        .map((booking) => (
                            <div
                                key={booking.id}
                                style={{
                                    border:
                                        "1px solid #ddd",
                                    padding:
                                        "15px",
                                    marginBottom:
                                        "10px",
                                    borderRadius:
                                        "8px",
                                }}
                            >
                                <h3>
                                    {
                                        booking.serviceName
                                    }
                                </h3>

                                <p>
                                    Customer:{" "}
                                    {
                                        booking.customerName
                                    }
                                </p>

                                <p>
                                    Date:{" "}
                                    {
                                        booking.date
                                    }
                                </p>

                                <p>
                                    Time:{" "}
                                    {
                                        booking.time
                                    }
                                </p>

                                <p>
                                    Amount: ₹
                                    {
                                        booking.amount
                                    }
                                </p>

                                <p>
                                    Status:{" "}
                                    {
                                        booking.status
                                    }
                                </p>
                            </div>
                        ))
                ) : (
                    <div>
                        <p>
                            You don't have any
                            bookings yet.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/customer/services"
                                )
                            }
                        >
                            Book Your First
                            Service
                        </button>
                    </div>
                )}
            </section>

        </div>
    );
}

export default CustomerDashboard;
