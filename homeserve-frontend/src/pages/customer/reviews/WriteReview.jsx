
import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import { apiRequest } from "../../../services/api";

function WriteReview() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    // ==========================================
    // LOAD BOOKING
    // ==========================================

    useEffect(() => {
        const savedBookings =
            JSON.parse(
                localStorage.getItem("customerBookings")
            ) || [];

        const foundBooking =
            savedBookings.find(
                (item) =>
                    String(
                        item.bookingId || item.id
                    ) === String(id)
            );

        setBooking(foundBooking || null);
    }, [id]);

    // ==========================================
    // SUBMIT REVIEW
    // ==========================================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        if (rating === 0) {
            setError("Please select a rating.");
            return;
        }

        if (!comment.trim()) {
            setError("Please write a comment.");
            return;
        }

        if (!booking) {
            setError("Booking information not found.");
            return;
        }

        try {
            setLoading(true);

            const review = {
                bookingId:
                    booking.bookingId || booking.id,

                customerId:
                    booking.customerId,

                customerName:
                    booking.customerName || "Customer",

                providerId:
                    booking.providerId,

                providerName:
                    booking.providerName ||
                    "Service Provider",

                serviceId:
                    booking.serviceId,

                serviceName:
                    booking.serviceName || "Service",

                rating: rating,

                comment: comment.trim(),
            };

            // Send review to Spring Boot
            await apiRequest("/reviews", {
                method: "POST",
                body: JSON.stringify(review),
            });

            setSubmitted(true);

        } catch (err) {
            setError(
                err.message ||
                "Failed to submit review."
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // SUCCESS SCREEN
    // ==========================================

    if (submitted) {
        return (
            <div className="page-container">

                <div className="success-card">

                    <h1>
                        Review Submitted! ⭐
                    </h1>

                    <p>
                        Thank you for sharing
                        your experience.
                    </p>

                    <div className="button-group">

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/customer/bookings"
                                )
                            }
                        >
                            Back to My Bookings
                        </button>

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

                    </div>

                </div>

            </div>
        );
    }

    // ==========================================
    // BOOKING NOT FOUND
    // ==========================================

    if (!booking) {
        return (
            <div className="page-container">

                <div className="empty-state">

                    <h1>
                        Booking Not Found
                    </h1>

                    <p>
                        We couldn't find this
                        booking.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/customer/bookings"
                            )
                        }
                    >
                        Back to My Bookings
                    </button>

                </div>

            </div>
        );
    }

    // ==========================================
    // REVIEW FORM
    // ==========================================

    return (
        <div className="page-container">

            <div className="page-header">

                <h1>
                    Write a Review
                </h1>

                <p>
                    Share your experience
                    with the provider.
                </p>

            </div>

            <div className="review-form-card">

                <h2>
                    {booking.serviceName ||
                        "Service"}
                </h2>

                <p>
                    Provider:{" "}
                    {booking.providerName ||
                        "Service Provider"}
                </p>

                <hr />

                <form onSubmit={handleSubmit}>

                    <div className="rating-section">

                        <h3>
                            Your Rating
                        </h3>

                        <div className="star-rating">

                            {[1, 2, 3, 4, 5].map(
                                (star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        className="star-button"
                                        onClick={() =>
                                            setRating(star)
                                        }
                                    >
                                        {star <= rating
                                            ? "⭐"
                                            : "☆"}
                                    </button>
                                )
                            )}

                        </div>

                        <p>
                            {rating > 0
                                ? `${rating} out of 5`
                                : "Select your rating"}
                        </p>

                    </div>

                    <div className="form-group">

                        <label>
                            Your Review
                        </label>

                        <textarea
                            value={comment}
                            onChange={(event) =>
                                setComment(
                                    event.target.value
                                )
                            }
                            placeholder="Tell us about your experience..."
                            rows="6"
                        />

                    </div>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    <div className="button-group">

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/customer/bookings"
                                )
                            }
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting..."
                                : "Submit Review"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default WriteReview;

