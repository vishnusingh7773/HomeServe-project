
import { useEffect, useState } from "react";
import { bookingsData } from "../../data/bookingsData";
import { addNotification } from "../../utils/notificationUtils";
import { useAuth } from "../../context/AuthContext";

function ProviderJobs() {
    const { user } = useAuth();

    const [jobs, setJobs] = useState([]);
    const [filter, setFilter] =
        useState("ALL");
    const [processingId, setProcessingId] =
        useState(null);

    // ==================================================
    // LOAD JOBS
    // ==================================================

    useEffect(() => {
        initializeJobs();

        const refreshJobs = () => {
            initializeJobs();
        };

        window.addEventListener(
            "storage",
            refreshJobs
        );

        window.addEventListener(
            "bookingsUpdated",
            refreshJobs
        );

        return () => {
            window.removeEventListener(
                "storage",
                refreshJobs
            );

            window.removeEventListener(
                "bookingsUpdated",
                refreshJobs
            );
        };
    }, [user]);

    // ==================================================
    // INITIALIZE BOOKINGS
    // ==================================================

    const initializeJobs = () => {
        const savedBookings =
            localStorage.getItem(
                "customerBookings"
            );

        let bookings;

        if (savedBookings) {
            try {
                bookings =
                    JSON.parse(
                        savedBookings
                    );
            } catch {
                bookings = [
                    ...bookingsData,
                ];
            }
        } else {
            bookings = [
                ...bookingsData,
            ];

            localStorage.setItem(
                "customerBookings",
                JSON.stringify(
                    bookings
                )
            );
        }

        loadJobs(bookings);
    };

    // ==================================================
    // LOAD PROVIDER JOBS
    // ==================================================

    const loadJobs = (
        bookings = null
    ) => {
        const currentBookings =
            bookings ||
            JSON.parse(
                localStorage.getItem(
                    "customerBookings"
                )
            ) ||
            [];

        const providerId =
            user?.id;

        const providerJobs =
            currentBookings.filter(
                (booking) => {
                    const status =
                        String(
                            booking.status ||
                                ""
                        ).toUpperCase();

                    const belongsToProvider =
                        providerId &&
                        String(
                            booking.providerId
                        ) ===
                            String(
                                providerId
                            );

                    const isJob =
                        status ===
                            "ACCEPTED" ||
                        status ===
                            "IN_PROGRESS" ||
                        status ===
                            "COMPLETED";

                    return (
                        belongsToProvider &&
                        isJob
                    );
                }
            );

        setJobs(
            providerJobs
        );
    };

    // ==================================================
    // START JOB
    // ==================================================

    const startJob = (
        booking
    ) => {
        updateJobStatus(
            booking,
            "IN_PROGRESS"
        );
    };

    // ==================================================
    // COMPLETE JOB
    // ==================================================

    const completeJob = (
        booking
    ) => {
        updateJobStatus(
            booking,
            "COMPLETED"
        );
    };

    // ==================================================
    // UPDATE STATUS
    // ==================================================

    const updateJobStatus = (
        booking,
        newStatus
    ) => {
        const bookingId =
            booking.bookingId ||
            booking.id;

        setProcessingId(
            bookingId
        );

        const currentBookings =
            JSON.parse(
                localStorage.getItem(
                    "customerBookings"
                )
            ) || [];

        const bookingExists =
            currentBookings.some(
                (item) => {
                    const itemId =
                        item.bookingId ||
                        item.id;

                    return (
                        String(
                            itemId
                        ) ===
                        String(
                            bookingId
                        )
                    );
                }
            );

        if (!bookingExists) {
            alert(
                "Booking not found."
            );

            setProcessingId(
                null
            );

            return;
        }

        const updatedBookings =
            currentBookings.map(
                (item) => {
                    const itemId =
                        item.bookingId ||
                        item.id;

                    if (
                        String(
                            itemId
                        ) ===
                        String(
                            bookingId
                        )
                    ) {
                        return {
                            ...item,
                            status:
                                newStatus,
                            updatedAt:
                                new Date().toISOString(),
                        };
                    }

                    return item;
                }
            );

        localStorage.setItem(
            "customerBookings",
            JSON.stringify(
                updatedBookings
            )
        );

        // ==================================================
        // CUSTOMER NOTIFICATIONS
        // ==================================================

        if (
            newStatus ===
            "IN_PROGRESS"
        ) {
            addNotification({
                title:
                    "Service Started",
                message: `Your ${
    booking.serviceName ||
    "service"
} service has been started by the provider.`,
                role: "CUSTOMER",
                bookingId,
            });
        }

        if (
            newStatus ===
            "COMPLETED"
        ) {
            addNotification({
                title:
                    "Service Completed",
                message: `Your ${
    booking.serviceName ||
    "service"
} service has been completed.`,
                role: "CUSTOMER",
                bookingId,
            });
        }

        window.dispatchEvent(
            new Event(
                "bookingsUpdated"
            )
        );

        loadJobs(
            updatedBookings
        );

        setProcessingId(
            null
        );
    };

    // ==================================================
    // FILTER
    // ==================================================

    const filteredJobs =
        filter === "ALL"
            ? jobs
            : jobs.filter(
                  (job) =>
                      String(
                          job.status ||
                              ""
                      ).toUpperCase() ===
                      filter
              );

    // ==================================================
    // UI
    // ==================================================

    return (
        <div>
            <h1>
                My Jobs
            </h1>

            <p>
                Manage your accepted
                and completed jobs.
            </p>

            {/* FILTERS */}

            <div>
                <button
                    type="button"
                    onClick={() =>
                        setFilter(
                            "ALL"
                        )
                    }
                >
                    All
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setFilter(
                            "ACCEPTED"
                        )
                    }
                >
                    Accepted
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setFilter(
                            "IN_PROGRESS"
                        )
                    }
                >
                    In Progress
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setFilter(
                            "COMPLETED"
                        )
                    }
                >
                    Completed
                </button>
            </div>

            <p>
                Showing{" "}
                {
                    filteredJobs.length
                }{" "}
                jobs
            </p>

            {/* JOB LIST */}

            {filteredJobs.length >
            0 ? (
                <div>
                    {filteredJobs.map(
                        (
                            job,
                            index
                        ) => {
                            const bookingId =
                                job.bookingId ||
                                job.id ||
                                index;

                            const status =
                                String(
                                    job.status ||
                                        ""
                                ).toUpperCase();

                            const isProcessing =
                                String(
                                    processingId
                                ) ===
                                String(
                                    bookingId
                                );

                            return (
                                <div
                                    key={
                                        bookingId
                                    }
                                    style={{
                                        border:
                                            "1px solid #ddd",
                                        padding:
                                            "20px",
                                        marginBottom:
                                            "20px",
                                        borderRadius:
                                            "8px",
                                    }}
                                >
                                    <h2>
                                        {job.serviceName ||
                                            "Service"}
                                    </h2>

                                    <p>
                                        <strong>
                                            Customer:
                                        </strong>{" "}
                                        {job.customerName ||
                                            "Customer"}
                                    </p>

                                    <p>
                                        <strong>
                                            Phone:
                                        </strong>{" "}
                                        {job.customerPhone ||
                                            "Not available"}
                                    </p>

                                    <p>
                                        <strong>
                                            Date:
                                        </strong>{" "}
                                        {job.date ||
                                            "Not available"}
                                    </p>

                                    <p>
                                        <strong>
                                            Time:
                                        </strong>{" "}
                                        {job.time ||
                                            "Not available"}
                                    </p>

                                    <p>
                                        <strong>
                                            Address:
                                        </strong>{" "}
                                        {job.address ||
                                            "Not available"}
                                    </p>

                                    <p>
                                        <strong>
                                            Amount:
                                        </strong>{" "}
                                        ₹
                                        {job.amount ||
                                            job.price ||
                                            0}
                                    </p>

                                    <p>
                                        <strong>
                                            Payment:
                                        </strong>{" "}
                                        {job.paymentStatus ||
                                            "Not available"}
                                    </p>

                                    <p>
                                        <strong>
                                            Status:
                                        </strong>{" "}
                                        {status}
                                    </p>

                                    {/* ACCEPTED */}

                                    {status ===
                                        "ACCEPTED" && (
                                        <button
                                            type="button"
                                            disabled={
                                                isProcessing
                                            }
                                            onClick={() =>
                                                startJob(
                                                    job
                                                )
                                            }
                                        >
                                            {isProcessing
                                                ? "Processing..."
                                                : "Start Job"}
                                        </button>
                                    )}

                                    {/* IN PROGRESS */}

                                    {status ===
                                        "IN_PROGRESS" && (
                                        <button
                                            type="button"
                                            disabled={
                                                isProcessing
                                            }
                                            onClick={() =>
                                                completeJob(
                                                    job
                                                )
                                            }
                                        >
                                            {isProcessing
                                                ? "Processing..."
                                                : "Mark as Completed"}
                                        </button>
                                    )}

                                    {/* COMPLETED */}

                                    {status ===
                                        "COMPLETED" && (
                                        <p>
                                            ✓ Job
                                            Completed
                                        </p>
                                    )}
                                </div>
                            );
                        }
                    )}
                </div>
            ) : (
                <div>
                    <h2>
                        No{" "}
                        {filter ===
                        "ALL"
                            ? ""
                            : filter
                                  .toLowerCase()
                                  .replace(
                                      "_",
                                      " "
                                  )}{" "}
                        jobs
                    </h2>

                    <p>
                        Accepted and
                        completed jobs
                        will appear here.
                    </p>
                </div>
            )}
        </div>
    );
}

export default ProviderJobs;

