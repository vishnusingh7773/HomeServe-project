import { useState } from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import { servicesData } from "../../../data/servicesData";
import { useAuth } from "../../../context/AuthContext";
import { apiRequest } from "../../../services/api";

function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useAuth();

    // ==================================================
    // FIND SERVICE
    // ==================================================

    const service = servicesData.find(
        (item) => String(item.id) === String(id)
    );

    // ==================================================
    // FORM STATE
    // ==================================================

    const [formData, setFormData] = useState({
        date: "",
        time: "",
        address: "",
        notes: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // ==================================================
    // SERVICE NOT FOUND
    // ==================================================

    if (!service) {
        return (
            <div>
                <h1>Service Not Found</h1>

                <button
                    type="button"
                    onClick={() => navigate("/customer/services")}
                >
                    Back to Services
                </button>
            </div>
        );
    }

    // ==================================================
    // CHANGE FORM
    // ==================================================

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));

        setError("");
    };

    // ==================================================
    // SUBMIT BOOKING
    // ==================================================

    const handleSubmit = async (event) => {
        event.preventDefault();

        console.log("CONTINUE TO PAYMENT CLICKED");

        setError("");

        // ==================================================
        // CHECK LOGIN
        // ==================================================

        if (!user) {
            setError("Please login before booking a service.");
            return;
        }

        // ==================================================
        // VALIDATION
        // ==================================================

        if (
            !formData.date ||
            !formData.time ||
            !formData.address.trim()
        ) {
            setError("Please fill in date, time and address.");
            return;
        }

        // ==================================================
        // LOG DATA
        // ==================================================

        console.log("USER:", user);
        console.log("SERVICE:", service);
        console.log("SERVICE ID:", service.id);
        console.log("FORM DATA:", formData);

        // ==================================================
        // CREATE BOOKING
        // Provider is intentionally NOT sent.
        // Backend will keep providerId = NULL.
        // ==================================================

        try {
            setLoading(true);

            console.log("CREATING BOOKING IN BACKEND...");

            const booking = await apiRequest(
                "/bookings",
                {
                    method: "POST",

                    body: JSON.stringify({
                        serviceId: service.id,
                        bookingDate: formData.date,
                        bookingTime: formData.time,
                        address: formData.address.trim(),
                    }),
                }
            );

            console.log(
                "BACKEND BOOKING CREATED:",
                booking
            );

            // ==================================================
            // SAVE BOOKING FOR PAYMENT PAGE
            // ==================================================

            sessionStorage.setItem(
                "pendingBooking",
                JSON.stringify(booking)
            );

            console.log(
                "BOOKING SAVED IN SESSION STORAGE"
            );

            // ==================================================
            // GO TO PAYMENT
            // ==================================================

            console.log("NAVIGATING TO PAYMENT...");

            navigate(
                `/customer/services/${service.id}/payment`
            );

        } catch (err) {
            console.error(
                "BOOKING ERROR:",
                err
            );

            setError(
                err.message ||
                "Unable to create booking."
            );

        } finally {
            setLoading(false);
        }
    };

    // ==================================================
    // UI
    // ==================================================

    return (
        <div>

            <h1>
                Book Service
            </h1>

            <h2>
                {service.name}
            </h2>

            <p>
                Service Price: ₹{service.price}
            </p>

            {/* ERROR */}

            {error && (
                <p>
                    {error}
                </p>
            )}

            {/* FORM */}

            <form onSubmit={handleSubmit}>

                {/* DATE */}

                <div>
                    <label>
                        Select Date
                    </label>

                    <br />

                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={
                            new Date()
                                .toISOString()
                                .split("T")[0]
                        }
                    />
                </div>

                <br />

                {/* TIME */}

                <div>
                    <label>
                        Select Time
                    </label>

                    <br />

                    <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                    />
                </div>

                <br />

                {/* ADDRESS */}

                <div>
                    <label>
                        Service Address
                    </label>

                    <br />

                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows="4"
                    />
                </div>

                <br />

                {/* NOTES */}

                <div>
                    <label>
                        Additional Notes
                    </label>

                    <br />

                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Any special instructions?"
                        rows="4"
                    />
                </div>

                <br />

                {/* BACK */}

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            `/customer/services/${service.id}`
                        )
                    }
                >
                    Back
                </button>

                {" "}

                {/* CONTINUE TO PAYMENT */}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Creating Booking..."
                        : "Continue to Payment"}
                </button>

            </form>

        </div>
    );
}

export default Booking;