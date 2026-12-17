import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { bookingsData } from "../../../data/bookingsData";
import { useAuth } from "../../../context/AuthContext";

function MyBookings() {
    const [bookings, setBookings] =
        useState([]);

    const [filter, setFilter] =
        useState("ALL");

    const navigate = useNavigate();

    const { user } = useAuth();

    // =====================================================
    // LOAD BOOKINGS
    // =====================================================

    useEffect(() => {
        loadBookings();

        const refreshBookings = () => {
            loadBookings();
        };

        window.addEventListener(
            "storage",
            refreshBookings
        );

        window.addEventListener(
            "bookingsUpdated",
            refreshBookings
        );

        return () => {
            window.removeEventListener(
                "storage",
                refreshBookings
            );

            window.removeEventListener(
                "bookingsUpdated",
                refreshBookings
            );
        };
    }, [user]);

    // =====================================================
    // LOAD CUSTOMER BOOKINGS
    // =====================================================

    const loadBookings = () => {
        const savedBookings =
            localStorage.getItem(
                "customerBookings"
            );

        let allBookings = [];

        if (savedBookings) {
            try {
                allBookings =
                    JSON.parse(
                        savedBookings
                    );
            } catch {
                allBookings = [
                    ...bookingsData,
                ];
            }
        } else {
            allBookings = [
                ...bookingsData,
            ];

            localStorage.setItem(
                "customerBookings",
                JSON.stringify(
                    allBookings
                )
            );
        }

        const customerId =
            user?.id;

        const customerBookings =
            customerId
                ? allBookings.filter(
                    (booking) =>
                        String(
                            booking.customerId
                        ) ===
                        String(
                            customerId
                        )
                )
                : [];

        setBookings(
            customerBookings
        );
    };

    // =====================================================
    // FILTER
    // =====================================================

    const filteredBookings =
        filter === "ALL"
            ? bookings
            : bookings.filter(
                (booking) =>
                    String(
                        booking.status || ""
                    ).toUpperCase() ===
                    filter
            );

    // =====================================================
    // STATUS LABEL
    // =====================================================

    const getStatusLabel = (
        status
    ) => {
        const normalized =
            String(
                status || ""
            ).toUpperCase();

        switch (normalized) {
            case "PENDING":
                return "Pending";

            case "ACCEPTED":
            case "CONFIRMED":
                return "Accepted";

            case "IN_PROGRESS":
                return "In Progress";

            case "COMPLETED":
                return "Completed";

            case "REJECTED":
                return "Rejected";

            case "CANCELLED":
                return "Cancelled";

            default:
                return "Unknown";
        }
    };

    // =====================================================
    // REVIEW
    // =====================================================

    const handleWriteReview = (
        bookingId
    ) => {
        navigate(
            `/customer/bookings/${bookingId}/review`
        );
    };

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="page-container">

            {/* =================================================
                PAGE HEADER
            ================================================= */}

            <div className="page-header">

                <h1>
                    My Bookings
                </h1>

                <p>
                    View and manage your
                    service bookings.
                </p>

            </div>


            {/* =================================================
                FILTERS
            ================================================= */}

            <div className="filter-buttons">

                <button
                    type="button"
                    className={
                        filter === "ALL"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("ALL")
                    }
                >
                    All
                </button>

                <button
                    type="button"
                    className={
                        filter === "PENDING"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("PENDING")
                    }
                >
                    Pending
                </button>

                <button
                    type="button"
                    className={
                        filter === "ACCEPTED"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("ACCEPTED")
                    }
                >
                    Accepted
                </button>

                <button
                    type="button"
                    className={
                        filter === "IN_PROGRESS"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("IN_PROGRESS")
                    }
                >
                    In Progress
                </button>

                <button
                    type="button"
                    className={
                        filter === "COMPLETED"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("COMPLETED")
                    }
                >
                    Completed
                </button>

                <button
                    type="button"
                    className={
                        filter === "REJECTED"
                            ? "filter-active"
                            : ""
                    }
                    onClick={() =>
                        setFilter("REJECTED")
                    }
                >
                    Rejected
                </button>

            </div>


            {/* =================================================
                RESULT COUNT
            ================================================= */}

            <div className="booking-summary">

                <span>
                    Showing{" "}
                    <strong>
                        {filteredBookings.length}
                    </strong>{" "}
                    bookings
                </span>

            </div>


            {/* =================================================
                BOOKINGS
            ================================================= */}

            {filteredBookings.length >
            0 ? (

                <div className="booking-list">

                    {filteredBookings.map(
                        (
                            booking,
                            index
                        ) => {

                            const bookingId =
                                booking.bookingId ||
                                booking.id ||
                                index;

                            const status =
                                String(
                                    booking.status ||
                                    ""
                                ).toUpperCase();

                            return (
                                <div
                                    className="booking-card"
                                    key={
                                        bookingId
                                    }
                                >

                                    {/* ================================
                                        TOP
                                    ================================= */}

                                    <div className="booking-card-header">

                                        <div>

                                            <span className="booking-label">
                                                BOOKING
                                            </span>

                                            <h2>
                                                {
                                                    booking.serviceName ||
                                                    "Service"
                                                }
                                            </h2>

                                        </div>

                                        <span
                                            className={`status ${
                                                status ===
                                                "PENDING"
                                                    ? "status-pending"
                                                    : ""
                                            } ${
                                                status ===
                                                "ACCEPTED" ||
                                                status ===
                                                "CONFIRMED"
                                                    ? "status-accepted"
                                                    : ""
                                            } ${
                                                status ===
                                                "IN_PROGRESS"
                                                    ? "status-progress"
                                                    : ""
                                            } ${
                                                status ===
                                                "COMPLETED"
                                                    ? "status-completed"
                                                    : ""
                                            } ${
                                                status ===
                                                "REJECTED" ||
                                                status ===
                                                "CANCELLED"
                                                    ? "status-rejected"
                                                    : ""
                                            }`}
                                        >
                                            {getStatusLabel(
                                                status
                                            )}
                                        </span>

                                    </div>


                                    {/* ================================
                                        DETAILS
                                    ================================= */}

                                    <div className="booking-details">

                                        <div className="booking-detail">

                                            <span>
                                                Provider
                                            </span>

                                            <strong>
                                                {
                                                    booking.providerName ||
                                                    "Provider"
                                                }
                                            </strong>

                                        </div>


                                        <div className="booking-detail">

                                            <span>
                                                Date
                                            </span>

                                            <strong>
                                                {
                                                    booking.date ||
                                                    "Not available"
                                                }
                                            </strong>

                                        </div>


                                        <div className="booking-detail">

                                            <span>
                                                Time
                                            </span>

                                            <strong>
                                                {
                                                    booking.time ||
                                                    "Not available"
                                                }
                                            </strong>

                                        </div>


                                        <div className="booking-detail">

                                            <span>
                                                Amount
                                            </span>

                                            <strong className="booking-price">
                                                ₹
                                                {
                                                    booking.amount ||
                                                    booking.price ||
                                                    0
                                                }
                                            </strong>

                                        </div>

                                    </div>


                                    {/* ================================
                                        ADDRESS
                                    ================================= */}

                                    <div className="booking-address">

                                        <span>
                                            Service Address
                                        </span>

                                        <p>
                                            {
                                                booking.address ||
                                                "Not available"
                                            }
                                        </p>

                                    </div>


                                    {/* ================================
                                        PAYMENT
                                    ================================= */}

                                    <div className="booking-payment">

                                        <span>
                                            Payment
                                        </span>

                                        <strong>
                                            {
                                                booking.paymentStatus ||
                                                "Not available"
                                            }
                                        </strong>

                                    </div>


                                    {/* ================================
                                        STATUS MESSAGE
                                    ================================= */}

                                    {status ===
                                        "PENDING" && (
                                            <div className="booking-message pending-message">
                                                ⏳ Waiting for
                                                provider
                                                confirmation.
                                            </div>
                                        )}


                                    {(status ===
                                        "ACCEPTED" ||
                                        status ===
                                        "CONFIRMED") && (
                                        <div className="booking-message accepted-message">
                                            ✓ Provider
                                            accepted your
                                            booking.
                                        </div>
                                    )}


                                    {status ===
                                        "IN_PROGRESS" && (
                                            <div className="booking-message progress-message">
                                                🔧 Your service
                                                is currently
                                                in progress.
                                            </div>
                                        )}


                                    {status ===
                                        "COMPLETED" && (
                                            <div className="booking-message completed-message">

                                                ✓ Service
                                                completed.

                                            </div>
                                        )}


                                    {status ===
                                        "REJECTED" && (
                                            <div className="booking-message rejected-message">
                                                ✕ This booking
                                                was rejected by
                                                the provider.
                                            </div>
                                        )}


                                    {/* ================================
                                        ACTIONS
                                    ================================= */}

                                    {status ===
                                        "COMPLETED" && (
                                            <div className="booking-actions">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleWriteReview(
                                                            bookingId
                                                        )
                                                    }
                                                >
                                                    ⭐ Write Review
                                                </button>

                                            </div>
                                        )}

                                </div>
                            );
                        }
                    )}

                </div>

            ) : (

                <div className="empty-state">

                    <div className="empty-icon">
                        📋
                    </div>

                    <h2>
                        No{" "}
                        {filter ===
                        "ALL"
                            ? ""
                            : getStatusLabel(
                                filter
                            ).toLowerCase()}{" "}
                        bookings
                    </h2>

                    <p>
                        Your bookings will
                        appear here.
                    </p>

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

            )}

        </div>
    );
}

export default MyBookings;