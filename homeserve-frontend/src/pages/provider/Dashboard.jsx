
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookingsData } from "../../data/bookingsData";
import StatCard from "../../components/common/StatCard";

function ProviderDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const savedBookings =
      JSON.parse(
        localStorage.getItem("customerBookings")
      ) || [];

    const allBookings = [
      ...savedBookings,
      ...bookingsData,
    ];

    setBookings(allBookings);
  };

  const pendingRequests =
    bookings.filter(
      (booking) =>
        booking.status === "PENDING"
    ).length;

  const acceptedJobs =
    bookings.filter(
      (booking) =>
        booking.status === "CONFIRMED"
    ).length;

  const completedJobs =
    bookings.filter(
      (booking) =>
        booking.status === "COMPLETED"
    ).length;

  const totalEarnings =
    bookings
      .filter(
        (booking) =>
          booking.status === "COMPLETED"
      )
      .reduce(
        (total, booking) =>
          total +
          Number(
            booking.amount ||
              booking.price ||
              0
          ),
        0
      );

  return (
    <div>
      <h1>
        Provider Dashboard 👋
      </h1>

      <p>
        Manage your requests, jobs and earnings.
      </p>

      {/* Statistics */}

      <section>
        <StatCard
          title="Pending Requests"
          value={pendingRequests}
        />

        <StatCard
          title="Accepted Jobs"
          value={acceptedJobs}
        />

        <StatCard
          title="Completed Jobs"
          value={completedJobs}
        />

        <StatCard
          title="Total Earnings"
          value={`₹${totalEarnings}`}
        />
      </section>

      {/* Quick Actions */}

      <section>
        <h2>Quick Actions</h2>

        <button
          onClick={() =>
            navigate("/provider/requests")
          }
        >
          View Requests
        </button>

        <button
          onClick={() =>
            navigate("/provider/jobs")
          }
        >
          My Jobs
        </button>

        <button
          onClick={() =>
            navigate("/provider/earnings")
          }
        >
          Earnings
        </button>

        <button
          onClick={() =>
            navigate("/provider/profile")
          }
        >
          Profile
        </button>
      </section>

      {/* Recent Jobs */}

      <section>
        <h2>Recent Jobs</h2>

        {bookings.length > 0 ? (
          bookings
            .slice(0, 5)
            .map((booking, index) => (
              <div
                key={
                  booking.bookingId ||
                  booking.id ||
                  index
                }
              >
                <hr />

                <h3>
                  {booking.serviceName}
                </h3>

                <p>
                  Date: {booking.date}
                </p>

                <p>
                  Status: {booking.status}
                </p>
              </div>
            ))
        ) : (
          <p>
            No jobs available.
          </p>
        )}
      </section>
    </div>
  );
}

export default ProviderDashboard;

