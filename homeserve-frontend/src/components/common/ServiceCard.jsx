import { useNavigate } from "react-router-dom";

function ServiceCard({ service }) {
    const navigate = useNavigate();

    return (
        <div className="service-card">

            <div className="service-card-content">

                <h2>
                    {service.name}
                </h2>

                <p>
                    {service.description}
                </p>

                <div className="service-info">

                    <p>
                        <strong>
                            Category:
                        </strong>{" "}
                        {service.category}
                    </p>

                    <p>
                        <strong>
                            Starting from:
                        </strong>{" "}
                        ₹{service.price}
                    </p>

                </div>

                <div className="service-actions">

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/customer/services/${service.id}`
                            )
                        }
                    >
                        View Details
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/customer/services/${service.id}/book`
                            )
                        }
                    >
                        Book Now
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ServiceCard;