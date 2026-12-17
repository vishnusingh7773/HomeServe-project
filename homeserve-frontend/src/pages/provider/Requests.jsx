import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

function ProviderRequests() {
    const { user } = useAuth();
    
    const [requests, setRequests] = useState([]);
    const [processingId, setProcessingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==================================================
    // LOAD PROVIDER REQUESTS FROM BACKEND
    // ==================================================

    const loadRequests = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Authentication token not found.");
                return;
            }

            if (!user?.id) {
                setError("Provider information not found.");
                return;
            }

            console.log("=================================");
            console.log("LOADING PROVIDER REQUESTS");
            console.log("PROVIDER ID:", user.id);
            console.log("PROVIDER NAME:", user.name);
            console.log("PROVIDER ROLE:", user.role);
            console.log(
                "PROVIDER CATEGORY:",
                user.serviceCategory
            );
            console.log("=================================");

            const response = await fetch(
                `http://localhost:8080/api/bookings/provider/${user.id}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            if (!response.ok) {
                const message = await response.text();

                throw new Error(
                    message ||
                    "Failed to load provider requests."
                );
            }

            const bookings = await response.json();

            // IMPORTANT DEBUG LOG
            console.log(
                "BACKEND BOOKINGS:",
                bookings
            );

            console.log(
                "NUMBER OF BOOKINGS:",
                bookings.length
            );

            // ==================================================
            // SHOW ONLY NEW PENDING BOOKINGS
            // ==================================================

            const pendingRequests = bookings.filter(
                (booking) => {
                    console.log(
                        "CHECKING BOOKING:",
                        booking
                    );

                    return (
                        String(booking.status).toUpperCase() ===
                            "PENDING" &&
                        booking.providerId == null
                    );
                }
            );

            console.log(
                "PENDING PROVIDER REQUESTS:",
                pendingRequests
            );

            console.log(
                "PENDING REQUEST COUNT:",
                pendingRequests.length
            );

            setRequests(pendingRequests);

        } catch (err) {
            console.error(
                "ERROR LOADING PROVIDER REQUESTS:",
                err
            );

            setError(
                err.message ||
                "Something went wrong."
            );

        } finally {
            setLoading(false);
        }
    };

    // ==================================================
    // LOAD WHEN PAGE OPENS
    // ==================================================

    useEffect(() => {
        if (user?.id) {
            loadRequests();
        }
    }, [user]);

    // ==================================================
    // ACCEPT REQUEST
    // ==================================================

    const handleAccept = async (bookingId) => {
        try {
            setProcessingId(bookingId);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error(
                    "Authentication token not found."
                );
            }

            console.log(
                "ACCEPTING BOOKING:",
                bookingId
            );

            const response = await fetch(
                `http://localhost:8080/api/bookings/${bookingId}/status?status=ACCEPTED`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const resultText =
                await response.text();

            if (!response.ok) {
                throw new Error(
                    resultText ||
                    "Failed to accept booking."
                );
            }

            console.log(
                "ACCEPT BOOKING RESPONSE:",
                resultText
            );

            alert(
                "Booking accepted successfully!"
            );

            // Remove accepted booking
            setRequests(
                (currentRequests) =>
                    currentRequests.filter(
                        (booking) =>
                            booking.id !== bookingId
                    )
            );

        } catch (err) {
            console.error(
                "ACCEPT BOOKING ERROR:",
                err
            );

            setError(
                err.message ||
                "Failed to accept booking."
            );

        } finally {
            setProcessingId(null);
        }
    };

    // ==================================================
    // REJECT REQUEST
    // ==================================================

    const handleReject = async (bookingId) => {
        try {
            setProcessingId(bookingId);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error(
                    "Authentication token not found."
                );
            }

            console.log(
                "REJECTING BOOKING:",
                bookingId
            );

            const response = await fetch(
                `http://localhost:8080/api/bookings/${bookingId}/status?status=REJECTED`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const resultText =
                await response.text();

            if (!response.ok) {
                throw new Error(
                    resultText ||
                    "Failed to reject booking."
                );
            }

            console.log(
                "REJECT BOOKING RESPONSE:",
                resultText
            );

            alert(
                resultText ||
                "Request rejected."
            );

            // Backend keeps the booking pending
            // because another provider can accept it.
            await loadRequests();

        } catch (err) {
            console.error(
                "REJECT BOOKING ERROR:",
                err
            );

            setError(
                err.message ||
                "Failed to reject booking."
            );

        } finally {
            setProcessingId(null);
        }
    };

    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {
        return (
            <div style={{ padding: "30px" }}>
                <h1>Service Requests</h1>
                <p>
                    Loading requests...
                </p>
            </div>
        );
    }

    // ==================================================
    // UI
    // ==================================================

    return (
        <div
            style={{
                padding: "30px",
            }}
        >

            <h1>
                Service Requests
            </h1>

            <p>
                Customer bookings matching your
                service category.
            </p>

            {/* ERROR */}

            {error && (
                <div
                    style={{
                        padding: "15px",
                        marginBottom: "20px",
                        background: "#ffe5e5",
                        color: "#c00",
                        borderRadius: "8px",
                    }}
                >
                    {error}
                </div>
            )}

            {/* PROVIDER INFORMATION */}

            <div
                style={{
                    padding: "15px",
                    marginBottom: "20px",
                    background: "#f5f5f5",
                    borderRadius: "8px",
                }}
            >
                <p>
                    <strong>
                        Provider:
                    </strong>{" "}
                    {user?.name || "Unknown"}
                </p>

                <p>
                    <strong>
                        Category:
                    </strong>{" "}
                    {user?.serviceCategory || "Not available"}
                </p>
            </div>

            {/* REQUEST COUNT */}

            <h3>
                Pending Requests:{" "}
                {requests.length}
            </h3>

            {/* ==================================================
                NO REQUESTS
            ================================================== */}

            {requests.length === 0 && (
                <div
                    style={{
                        padding: "30px",
                        marginTop: "20px",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                    }}
                >
                    <h2>
                        No Pending Requests
                    </h2>

                    <p>
                        There are currently no new
                        service requests matching
                        your service category.
                    </p>

                    <button
                        type="button"
                        onClick={loadRequests}
                    >
                        Refresh
                    </button>
                </div>
            )}

            {/* ==================================================
                REQUEST LIST
            ================================================== */}

            {requests.map((booking) => {

                const bookingId =
                    booking.id;

                const isProcessing =
                    String(processingId) ===
                    String(bookingId);

                return (
                    <div
                        key={bookingId}
                        style={{
                            border: "1px solid #ddd",
                            padding: "20px",
                            marginTop: "20px",
                            borderRadius: "10px",
                            background: "#fff",
                        }}
                    >

                        <h2>
                            Service Booking #
                            {bookingId}
                        </h2>

                        <p>
                            <strong>
                                Service ID:
                            </strong>{" "}
                            {booking.serviceId}
                        </p>

                        <p>
                            <strong>
                                Customer ID:
                            </strong>{" "}
                            {booking.customerId}
                        </p>

                        <p>
                            <strong>
                                Date:
                            </strong>{" "}
                            {booking.bookingDate ||
                                "Not available"}
                        </p>

                        <p>
                            <strong>
                                Time:
                            </strong>{" "}
                            {booking.bookingTime ||
                                "Not available"}
                        </p>

                        <p>
                            <strong>
                                Address:
                            </strong>{" "}
                            {booking.address ||
                                "Not available"}
                        </p>

                        <p>
                            <strong>
                                Amount:
                            </strong>{" "}
                            ₹{booking.price || 0}
                        </p>

                        <p>
                            <strong>
                                Status:
                            </strong>{" "}
                            {booking.status}
                        </p>

                        <p>
                            <strong>
                                Provider:
                            </strong>{" "}
                            Not assigned
                        </p>

                        {/* ACCEPT */}

                        <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                                handleAccept(
                                    bookingId
                                )
                            }
                            style={{
                                marginRight: "10px",
                                padding: "10px 20px",
                                cursor:
                                    isProcessing
                                        ? "not-allowed"
                                        : "pointer",
                            }}
                        >
                            {isProcessing
                                ? "Processing..."
                                : "Accept Request"}
                        </button>

                        {/* REJECT */}

                        <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                                handleReject(
                                    bookingId
                                )
                            }
                            style={{
                                padding: "10px 20px",
                                cursor:
                                    isProcessing
                                        ? "not-allowed"
                                        : "pointer",
                            }}
                        >
                            {isProcessing
                                ? "Processing..."
                                : "Reject Request"}
                        </button>

                    </div>
                );
            })}

        </div>
    );
}

export default ProviderRequests;


