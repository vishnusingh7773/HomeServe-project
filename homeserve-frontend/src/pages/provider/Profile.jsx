
import { useEffect, useState } from "react";

function ProviderProfile() {
  const [profile, setProfile] =
    useState({
      name: "",
      email: "",
      phone: "",
      service: "",
      experience: "",
      address: "",
    });

  const [message, setMessage] =
    useState("");

  useEffect(() => {
    const savedProfile =
      JSON.parse(
        localStorage.getItem(
          "providerProfile"
        )
      ) || {};

    setProfile({
      name: savedProfile.name || "",
      email: savedProfile.email || "",
      phone: savedProfile.phone || "",
      service: savedProfile.service || "",
      experience:
        savedProfile.experience || "",
      address:
        savedProfile.address || "",
    });
  }, []);

  const handleChange = (event) => {
    const { name, value } =
      event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "providerProfile",
      JSON.stringify(profile)
    );

    setMessage(
      "Provider profile updated successfully."
    );
  };

  return (
    <div>
      <h1>Provider Profile</h1>

      <p>
        Manage your professional information.
      </p>

      {message && (
        <p>{message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label>
            Email
          </label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label>
            Phone
          </label>

          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Enter your phone"
          />
        </div>

        <div>
          <label>
            Service
          </label>

          <input
            type="text"
            name="service"
            value={profile.service}
            onChange={handleChange}
            placeholder="Example: Electrician"
          />
        </div>

        <div>
          <label>
            Experience
          </label>

          <input
            type="text"
            name="experience"
            value={profile.experience}
            onChange={handleChange}
            placeholder="Example: 5 years"
          />
        </div>

        <div>
          <label>
            Service Address
          </label>

          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            placeholder="Enter your service address"
            rows="4"
          />
        </div>

        <button type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default ProviderProfile;

