import { useState } from "react";
import { servicesData } from "../../data/servicesData";

function AdminServices() {
    const [services, setServices] = useState(
        servicesData.map((service) => ({
            ...service,
            status: "ACTIVE",
        }))
    );

    const toggleStatus = (id) => {
        setServices((currentServices) =>
            currentServices.map((service) =>
                service.id === id
                    ? {
                        ...service,
                        status:
                            service.status === "ACTIVE"
                                ? "INACTIVE"
                                : "ACTIVE",
                    }
                    : service
            )
        );
    };

    return (
        <div>
            <h1>Manage Services</h1>

            <p>
                Manage all services available on HomeServe.
            </p>

            {services.length > 0 ? (
                <div>
                    {services.map((service) => (
                        <div key={service.id}>
                            <hr />

                            <h2>{service.name}</h2>

                            <p>
                                <strong>Category:</strong>{" "}
                                {service.category}
                            </p>

                            <p>
                                <strong>Price:</strong>{" "}
                                ₹{service.price}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {service.status}
                            </p>

                            <button
                                onClick={() =>
                                    toggleStatus(service.id)
                                }
                            >
                                {service.status === "ACTIVE"
                                    ? "Disable Service"
                                    : "Enable Service"}
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No services found.</p>
            )}
        </div>
    );
}

export default AdminServices;