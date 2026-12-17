
import { useEffect, useState } from "react";
import { bookingsData } from "../../data/bookingsData";

function ProviderEarnings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadEarnings();
  }, []);

  const loadEarnings = () => {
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

  const completedBookings = bookings.filter(
    (booking) =>
      booking.status === "COMPLETED"
  );

  const totalEarnings =
    completedBookings.reduce(
      (total, booking) =>
        total +
        Number(
          booking.amount ||
            booking.price ||
            0
        ),
      0
    );

  const totalJobs =
    completedBookings.length;

  const averageEarning =
    totalJobs > 0
      ? Math.round(
          totalEarnings / totalJobs
        )
      : 0;

  return (
    <div>
      <h1>My Earnings</h1>

      <p>
        Track your completed jobs and earnings.
      </p>

      <section>
        <div>
          <h2>
            ₹{totalEarnings}
          </h2>
          <p>Total Earnings</p>
        </div>

        <div>
          <h2>
            {totalJobs}
          </h2>
          <p>Completed Jobs</p>
        </div>

        <div>
          <h2>
            ₹{averageEarning}
          </h2>
          <p>Average per Job</p>
        </div>
      </section>

      <section>
        <h2>Completed Jobs</h2>

        {completedBookings.length > 0 ? (
          <div>
            {completedBookings.map(
              (booking, index) => (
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
                    Customer:{" "}
                    {booking.customerName ||
                      "Customer"}
                  </p>

                  <p>
                    Amount: ₹
                    {booking.amount ||
                      booking.price ||
                      0}
                  </p>

                  <p>
                    Status: COMPLETED
                  </p>
                </div>
              )
            )}
          </div>
        ) : (
          <p>
            No completed jobs yet.
          </p>
        )}
      </section>
    </div>
  );
}

export default ProviderEarnings;
