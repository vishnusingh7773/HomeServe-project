import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [message, setMessage] =
      useState("");

  // ==========================================
  // LOAD PROFILE
  // ==========================================

  useEffect(() => {
    const savedProfile =
        localStorage.getItem(
            "customerProfile"
        );

    if (savedProfile) {
      try {
        setProfile(
            JSON.parse(savedProfile)
        );
        return;
      } catch {
        // Use default profile
      }
    }

    setProfile({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
    });
  }, [user]);

  // ==========================================
  // HANDLE CHANGE
  // ==========================================

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setMessage("");
  };

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!profile.name.trim()) {
      setMessage(
          "Please enter your name."
      );
      return;
    }

    if (!profile.phone.trim()) {
      setMessage(
          "Please enter your phone number."
      );
      return;
    }

    localStorage.setItem(
        "customerProfile",
        JSON.stringify({
          ...profile,
          name: profile.name.trim(),
          phone: profile.phone.trim(),
          address:
              profile.address.trim(),
        })
    );

    setMessage(
        "Profile updated successfully."
    );
  };

  return (
      <div className="page-container">

        <div className="page-header">
          <h1>My Profile</h1>

          <p>
            Manage your personal
            information.
          </p>
        </div>

        <div className="profile-card">

          <form
              onSubmit={handleSubmit}
          >

            <div className="form-group">
              <label>
                Full Name
              </label>

              <input
                  type="text"
                  name="name"
                  value={
                    profile.name
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label>
                Email
              </label>

              <input
                  type="email"
                  name="email"
                  value={
                    profile.email
                  }
                  disabled
              />

              <small>
                Email cannot be changed here.
              </small>
            </div>

            <div className="form-group">
              <label>
                Phone Number
              </label>

              <input
                  type="tel"
                  name="phone"
                  value={
                    profile.phone
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>
                Address
              </label>

              <textarea
                  name="address"
                  value={
                    profile.address
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter your address"
                  rows="4"
              />
            </div>

            {message && (
                <p className="form-message">
                  {message}
                </p>
            )}

            <button
                type="submit"
            >
              Save Changes
            </button>

          </form>

        </div>

      </div>
  );
}

export default Profile;