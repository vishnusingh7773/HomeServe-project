
import { useEffect, useState } from "react";

function AdminReviews() {
  const [reviews, setReviews] =
    useState([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = () => {
    const savedReviews =
      JSON.parse(
        localStorage.getItem(
          "providerReviews"
        )
      ) || [];

    setReviews(savedReviews);
  };

  const deleteReview = (reviewId) => {
    const updatedReviews =
      reviews.filter(
        (review) =>
          review.id !== reviewId
      );

    localStorage.setItem(
      "providerReviews",
      JSON.stringify(updatedReviews)
    );

    setReviews(updatedReviews);
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) =>
              total +
              Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div>
      <h1>Reviews Management</h1>

      <p>
        Manage customer reviews and ratings.
      </p>

      <section>
        <h2>
          ⭐ {averageRating}
        </h2>

        <p>
          Average Rating
        </p>

        <p>
          Total Reviews: {reviews.length}
        </p>
      </section>

      <section>
        <h2>All Reviews</h2>

        {reviews.length > 0 ? (
          <div>
            {reviews.map((review) => (
              <div key={review.id}>
                <hr />

                <h3>
                  {review.customerName ||
                    "Customer"}
                </h3>

                <p>
                  Service:{" "}
                  {review.serviceName ||
                    "Service"}
                </p>

                <p>
                  Rating:{" "}
                  {"⭐".repeat(
                    Number(review.rating || 0)
                  )}
                </p>

                <p>
                  {review.comment}
                </p>

                <p>
                  Booking ID:{" "}
                  {review.bookingId ||
                    "N/A"}
                </p>

                <button
                  onClick={() =>
                    deleteReview(
                      review.id
                    )
                  }
                >
                  Remove Review
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>
            No customer reviews available.
          </p>
        )}
      </section>
    </div>
  );
}

export default AdminReviews;

