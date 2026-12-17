import { useNavigate } from "react-router-dom";
import { bookingsData } from "../../data/bookingsData";
import { reviewsData } from "../../data/reviewsData";

function AdminDashboard() {
    const navigate = useNavigate();

    const totalBookings = bookingsData.length;

    const pendingBookings = bookingsData.filter(
        (booking) => booking.status === "PENDING"
    ).length;

    const completedBookings = bookingsData.filter(
        (booking) => booking.status === "COMPLETED"
    ).length;

    const totalReviews = reviewsData.length;

    return (
        <div>
            <h1>Admin Dashboard</h1>

            <p>
                Manage HomeServe platform activity.
            </p>

            <section>
                <div>
                    <h2>{totalBookings}</h2>
                    <p>Total Bookings</p>
                </div>

                <div>
                    <h2>{pendingBookings}</h2>
                    <p>Pending Bookings</p>
                </div>

                <div>
                    <h2>{completedBookings}</h2>
                    <p>Completed Bookings</p>
                </div>

                <div>
                    <h2>{totalReviews}</h2>
                    <p>Total Reviews</p>
                </div>
            </section>

            <section>
                <h2>Admin Actions</h2>

                <button
                    onClick={() =>
                        navigate("/admin/users")
                    }
                >
                    Manage Users
                </button>

                <button
                    onClick={() =>
                        navigate("/admin/providers")
                    }
                >
                    Manage Providers
                </button>

                <button
                    onClick={() =>
                        navigate("/admin/bookings")
                    }
                >
                    Manage Bookings
                </button>

                <button
                    onClick={() =>
                        navigate("/admin/reviews")
                    }
                >
                    Manage Reviews
                </button>
            </section>
        </div>
    );
}

export default AdminDashboard;