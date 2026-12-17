
import { useNavigate, useParams } from "react-router-dom";
import { servicesData } from "../../../data/servicesData";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = servicesData.find(
    (item) => String(item.id) === String(id)
  );

  if (!service) {
    return (
      <div>
        <h1>Service Not Found</h1>

        <p>
          The service you are looking for does not
          exist.
        </p>

        <button
          onClick={() =>
            navigate("/customer/services")
          }
        >
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>{service.name}</h1>

      <p>{service.description}</p>

      <p>
        <strong>Category:</strong>{" "}
        {service.category}
      </p>

      <p>
        <strong>Price:</strong> ₹{service.price}
      </p>

      <button
        onClick={() =>
          navigate("/customer/services")
        }
      >
        Back to Services
      </button>

      <button
        onClick={() =>
          navigate(
            `/customer/services/${service.id}/book`
)
}
>
Book Now
</button>
</div>
);
}

export default ServiceDetails;

