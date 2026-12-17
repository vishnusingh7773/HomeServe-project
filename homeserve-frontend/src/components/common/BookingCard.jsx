
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingCard({ booking, onCancel }) {
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] =
    useState(false);

  const status =
    booking.status || "PENDING";

  const canCancel =
    status === "PENDING" ||
    status === "CONFIRMED";

  const bookingId =
    booking.bookingId || booking.id;

  const reviews =
    JSON.parse(
      localStorage.getItem("providerReviews")
    ) || [];

  const hasReviewed = reviews.some(
    (review) =>
      String(review.bookingId) ===
      String(bookingId)
  );

  const canReview =
    status === "COMPLETED" &&
    bookingId &&
    !hasReviewed;

  const handleCancel = () => {
    if (onCancel) {
      onCancel(booking);
    }

    setShowConfirm(false);
  };

  const getStatusMessage = () => {
    switch (status) {
      case "PENDING":
        return "Waiting for provider confirmation.";

      case "CONFIRMED":
        return "Provider accepted your booking.";

      case "COMPLETED":
        return "Service has been completed.";

      case "CANCELLED":
        return "This booking was cancelled.";

      case "REJECTED":
        return "Provider rejected this request.";

      default:
        return "Booking status unavailable.";
    }
  };

  return (
    <div>
      <h2>
        {booking.serviceName}
      </h2>

      <p>
        <strong>Provider:</strong>{" "}
        {booking.providerName ||
          "Not assigned"}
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
        {booking.address ||
          "Not available"}
      </p>

      <p>
        <strong>Amount:</strong>{" "}
        ₹
        {booking.amount ||
          booking.price ||
          0}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {status}
      </p>

      <p>
        {getStatusMessage()}
      </p>

      {booking.paymentStatus && (
        <p>
          <strong>Payment:</strong>{" "}
          {booking.paymentStatus}
        </p>
      )}

      {canCancel && onCancel && (
        <div>
          {!showConfirm ? (
            <button
              onClick={() =>
                setShowConfirm(true)
              }
            >
              Cancel Booking
            </button>
          ) : (
            <div>
              <p>
                Are you sure you want to
                cancel this booking?
              </p>

              <button
                onClick={() =>
                  setShowConfirm(false)
                }
              >
                No
              </button>

              <button
                onClick={handleCancel}
              >
                Yes, Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {status === "COMPLETED" &&
        hasReviewed && (
          <p>
            ✓ Review Submitted
          </p>
        )}

      {canReview && (
        <button
          onClick={() =>
            navigate(
              `/customer/bookings/${bookingId}/review`
)
}
>
⭐ Write Review
</button>
)}
</div>
);
}

export default BookingCard;

