import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const defaultReviews = [
  {
    id: "default-1",
    customerName: "Rahul",
    rating: 5,
    comment:
        "Excellent service and very professional.",
    serviceName:
        "Home Cleaning",
    providerId: 201,
  },
  {
    id: "default-2",
    customerName: "Priya",
    rating: 4,
    comment:
        "Good service. Arrived on time.",
    serviceName:
        "AC Repair",
    providerId: 201,
  },
];

function ProviderReviews() {
  const { user } = useAuth();

  const [reviews, setReviews] =
      useState([]);

  // ==================================================
  // LOAD REVIEWS
  // ==================================================

  useEffect(() => {
    loadReviews();

    const refreshReviews = () => {
      loadReviews();
    };

    window.addEventListener(
        "storage",
        refreshReviews
    );

    window.addEventListener(
        "reviewsUpdated",
        refreshReviews
    );

    return () => {
      window.removeEventListener(
          "storage",
          refreshReviews
      );

      window.removeEventListener(
          "reviewsUpdated",
          refreshReviews
      );
    };
  }, [user]);

  // ==================================================
  // LOAD PROVIDER REVIEWS
  // ==================================================

  const loadReviews = () => {
    const savedReviews =
        JSON.parse(
            localStorage.getItem(
                "providerReviews"
            )
        ) || [];

    const providerId =
        user?.id;

    // Combine saved + default reviews
    const allReviews = [
      ...savedReviews,
      ...defaultReviews,
    ];

    // Remove duplicate reviews
    const uniqueReviews =
        Array.from(
            new Map(
                allReviews.map(
                    (review) => [
                      String(
                          review.id
                      ),
                      review,
                    ]
                )
            ).values()
        );

    // Only current provider's reviews
    const providerReviews =
        providerId
            ? uniqueReviews.filter(
                (review) =>
                    String(
                        review.providerId
                    ) ===
                    String(
                        providerId
                    )
            )
            : [];

    setReviews(
        providerReviews
    );
  };

  // ==================================================
  // STATISTICS
  // ==================================================

  const totalReviews =
      reviews.length;

  const averageRating =
      totalReviews > 0
          ? (
              reviews.reduce(
                  (
                      total,
                      review
                  ) =>
                      total +
                      Number(
                          review.rating ||
                          0
                      ),
                  0
              ) /
              totalReviews
          ).toFixed(1)
          : "0.0";

  // ==================================================
  // RATING DISTRIBUTION
  // ==================================================

  const getRatingCount = (
      rating
  ) => {
    return reviews.filter(
        (review) =>
            Number(
                review.rating
            ) === rating
    ).length;
  };

  // ==================================================
  // UI
  // ==================================================

  return (
      <div>
        <h1>
          My Reviews
        </h1>

        <p>
          View feedback from your
          customers.
        </p>

        {/* ==================================================
                SUMMARY
            ================================================== */}

        <section>
          <h2>
            ⭐ {averageRating}
          </h2>

          <p>
            Average Rating
          </p>

          <p>
            {totalReviews} Reviews
          </p>
        </section>

        {/* ==================================================
                RATING BREAKDOWN
            ================================================== */}

        <section>
          <h2>
            Rating Breakdown
          </h2>

          {[5, 4, 3, 2, 1].map(
              (rating) => (
                  <p
                      key={rating}
                  >
                    {"⭐".repeat(
                        rating
                    )}{" "}
                    —{" "}
                    {
                      getRatingCount(
                          rating
                      )
                    }
                  </p>
              )
          )}
        </section>

        {/* ==================================================
                CUSTOMER REVIEWS
            ================================================== */}

        <section>
          <h2>
            Customer Reviews
          </h2>

          {reviews.length >
          0 ? (
              <div>
                {reviews.map(
                    (
                        review
                    ) => (
                        <div
                            key={
                              review.id
                            }
                            style={{
                              border:
                                  "1px solid #ddd",
                              padding:
                                  "20px",
                              marginBottom:
                                  "15px",
                              borderRadius:
                                  "8px",
                            }}
                        >
                          <h3>
                            {
                              review.customerName
                            }
                          </h3>

                          <p>
                            <strong>
                              Service:
                            </strong>{" "}
                            {
                                review.serviceName ||
                                "Service"
                            }
                          </p>

                          <p>
                            <strong>
                              Rating:
                            </strong>{" "}
                            {"⭐".repeat(
                                Number(
                                    review.rating
                                )
                            )}
                          </p>

                          <p>
                            {
                              review.comment
                            }
                          </p>

                          {review.createdAt && (
                              <p>
                                <small>
                                  {new Date(
                                      review.createdAt
                                  ).toLocaleString()}
                                </small>
                              </p>
                          )}
                        </div>
                    )
                )}
              </div>
          ) : (
              <div>
                <h3>
                  No Reviews Yet
                </h3>

                <p>
                  Customer reviews
                  will appear here
                  after completed
                  services.
                </p>
              </div>
          )}
        </section>
      </div>
  );
}

export default ProviderReviews;