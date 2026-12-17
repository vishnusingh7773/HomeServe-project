
import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] =
    useState(null);

  const [paymentMethod, setPaymentMethod] =
    useState("UPI");

  const [error, setError] =
    useState("");

  useEffect(() => {
    const storedBooking =
      sessionStorage.getItem(
        "pendingBooking"
      );

    if (storedBooking) {
      setBooking(
        JSON.parse(storedBooking)
      );
    }
  }, []);

  if (!booking) {
    return (
      <div>
        <h1>Booking Not Found</h1>

        <p>
          Please create a booking before making
          a payment.
        </p>

        <button
          onClick={() =>
            navigate("/customer/services")
          }
        >
          Browse Services
        </button>
      </div>
    );
  }

  const handlePayment = () => {
    if (!paymentMethod) {
      setError(
        "Please select a payment method."
      );
      return;
    }

    const completedBooking = {
      ...booking,
      bookingId: `BK${Date.now()}`,
      paymentMethod,
      paymentStatus: "PAID",
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    const existingBookings =
      JSON.parse(
        localStorage.getItem(
          "customerBookings"
        )
      ) || [];

    const updatedBookings = [
      completedBooking,
      ...existingBookings,
    ];

    localStorage.setItem(
      "customerBookings",
      JSON.stringify(updatedBookings)
    );

    sessionStorage.setItem(
      "completedBooking",
      JSON.stringify(completedBooking)
    );

    sessionStorage.removeItem(
      "pendingBooking"
    );

    navigate(
      `/customer/services/${id}/booking-success`
);
};

return (
    <div>
        <h1>Payment</h1>

        <h2>
            {booking.serviceName}
        </h2>

        <p>
            Date: {booking.date}
        </p>

        <p>
            Time: {booking.time}
        </p>

        <p>
            Address: {booking.address}
        </p>

        <h2>
            Total: ₹{booking.price}
        </h2>

        <h3>
            Select Payment Method
        </h3>

        <div>
            <label>
                <input
                    type="radio"
                    value="UPI"
                    checked={
                        paymentMethod === "UPI"
                    }
                    onChange={(event) =>
                        setPaymentMethod(
                            event.target.value
                        )
                    }
                />

                UPI
            </label>
        </div>

        <div>
            <label>
                <input
                    type="radio"
                    value="CARD"
                    checked={
                        paymentMethod === "CARD"
                    }
                    onChange={(event) =>
                        setPaymentMethod(
                            event.target.value
                        )
                    }
                />

                Card
            </label>
        </div>

        <div>
            <label>
                <input
                    type="radio"
                    value="CASH"
                    checked={
                        paymentMethod === "CASH"
                    }
                    onChange={(event) =>
                        setPaymentMethod(
                            event.target.value
                        )
                    }
                />

                Cash on Service
            </label>
        </div>

        {error && (
            <p>{error}</p>
        )}

        <button
            onClick={() =>
                navigate(
                    `/customer/services/${id}/book`
                )
            }
        >
            Back
        </button>

        <button
            onClick={handlePayment}
        >
            Confirm Payment
        </button>
    </div>
);
}

export default Payment;

