import { useNavigate } from "react-router-dom";

function ServiceCard({ service }) {
    // Used to navigate to another page
    const navigate = useNavigate();

    // Open service details page
    const handleViewDetails = () => {
        navigate(`/customer/services/${service.id}`);
    };

    return (
        <div>
            {/* Service name */}
            <h3>{service.name}</h3>

            {/* Category */}
            <p>{service.category}</p>

            {/* Provider */}
            <p>Provider: {service.provider}</p>

            <p>
                Experience: {service.providerExperience}
            </p>

            {/* Rating */}
            <p>⭐ {service.rating}</p>

            {/* Verified badge */}
            {service.verified && (
                <span>✓ Verified</span>
            )}

            {/* Description */}
            <p>{service.description}</p>

            {/* Price */}
            <p>
                Starting from ₹{service.price}
            </p>

            {/* ================= ACTIONS ================= */}

            <button onClick={handleViewDetails}>
                View Details
            </button>

            <button>
                Book Now
            </button>
        </div>
    );
}

export default ServiceCard;