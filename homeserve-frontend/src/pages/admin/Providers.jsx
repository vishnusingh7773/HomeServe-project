
import { useEffect, useState } from "react";

function AdminProviders() {
  const [providers, setProviders] =
    useState([]);

  useEffect(() => {
    loadProviders();
  }, []);

  const loadProviders = () => {
    const savedProviders =
      JSON.parse(
        localStorage.getItem(
          "providers"
        )
      ) || [];

    setProviders(savedProviders);
  };

  const updateStatus = (
    providerId,
    status
  ) => {
    const updatedProviders =
      providers.map(
        (provider) =>
          provider.id === providerId
            ? {
                ...provider,
                status,
              }
            : provider
      );

    localStorage.setItem(
      "providers",
      JSON.stringify(
        updatedProviders
      )
    );

    setProviders(updatedProviders);
  };

  return (
    <div>
      <h1>
        Provider Management
      </h1>

      <p>
        Manage service providers.
      </p>

      <p>
        Total Providers:{" "}
        {providers.length}
      </p>

      {providers.length > 0 ? (
        <div>
          {providers.map(
            (provider, index) => (
              <div
                key={
                  provider.id ||
                  index
                }
              >
                <hr />

                <h2>
                  {provider.name ||
                    "Provider"}
                </h2>

                <p>
                  Email:{" "}
                  {provider.email ||
                    "Not available"}
                </p>

                <p>
                  Phone:{" "}
                  {provider.phone ||
                    "Not available"}
                </p>

                <p>
                  Service:{" "}
                  {provider.service ||
                    "Not specified"}
                </p>

                <p>
                  Status:{" "}
                  {provider.status ||
                    "PENDING"}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    updateStatus(
                      provider.id,
                      "APPROVED"
                    )
                  }
                >
                  Approve
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateStatus(
                      provider.id,
                      "SUSPENDED"
                    )
                  }
                >
                  Suspend
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateStatus(
                      provider.id,
                      "PENDING"
                    )
                  }
                >
                  Set Pending
                </button>
              </div>
            )
          )}
        </div>
      ) : (
        <div>
          <h2>
            No Providers Found
          </h2>

          <p>
            Registered providers will
            appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export default AdminProviders;

