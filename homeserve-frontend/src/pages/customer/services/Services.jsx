import { useMemo, useState } from "react";
import { servicesData } from "../../../data/servicesData";
import ServiceCard from "../../../components/common/ServiceCard";

function Services() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("ALL");

    const categories = [
        "ALL",
        ...new Set(
            servicesData.map(
                (service) => service.category
            )
        ),
    ];

    const filteredServices = useMemo(() => {
        return servicesData.filter((service) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                service.name
                    .toLowerCase()
                    .includes(searchText) ||
                service.description
                    .toLowerCase()
                    .includes(searchText);

            const matchesCategory =
                category === "ALL" ||
                service.category === category;

            return (
                matchesSearch &&
                matchesCategory
            );
        });
    }, [search, category]);

    return (
        <div>
            <h1>Home Services</h1>

            <p>
                Find trusted professionals for your home.
            </p>

            <div>
                <input
                    type="text"
                    placeholder="Search services..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                >
                    {categories.map((item) => (
                        <option
                            key={item}
                            value={item}
                        >
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            {filteredServices.length > 0 ? (
                <div>
                    {filteredServices.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                        />
                    ))}
                </div>
            ) : (
                <div>
                    <h2>No Services Found</h2>

                    <p>
                        Try another search or category.
                    </p>
                </div>
            )}
        </div>
    );
}

export default Services;