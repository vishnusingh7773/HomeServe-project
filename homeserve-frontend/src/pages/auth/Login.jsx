import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
    const { login } = useAuth();

    // ==================================================
    // FORM STATE
    // ==================================================

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("CUSTOMER");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // ==================================================
    // LOGIN
    // ==================================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // ==================================================
        // VALIDATION
        // ==================================================

        if (!email.trim()) {
            setError("Please enter your email.");
            return;
        }

        if (!password.trim()) {
            setError("Please enter your password.");
            return;
        }

        try {
            setLoading(true);

            // ==================================================
            // CALL SPRING BOOT LOGIN API
            // ==================================================

            const response = await fetch(
                "http://localhost:8080/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            // ==================================================
            // BACKEND ERROR
            // ==================================================

            if (!response.ok) {
                throw new Error(
                    data.message || "Login failed."
                );
            }

            // ==================================================
            // CHECK ROLE
            // ==================================================

            if (data.role !== role) {
                throw new Error(
                    `You selected ${role}, but this account is ${data.role}.`
                );
            }

            // ==================================================
            // USER DATA
            // ==================================================

            const userData = {
                id: data.id,
                name: data.name,
                email: data.email,
                phone: data.phone,
                role: data.role,
                verified: data.verified,
            };

            // ==================================================
            // SAVE USER + JWT
            // ==================================================

            localStorage.removeItem("user");
            localStorage.removeItem("token");

            login(userData, data.token);

        } catch (err) {
            setError(
                err.message || "Unable to login."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            {/* ==================================================
                HEADER
            ================================================== */}

            <h1>
                Login
            </h1>

            <p>
                Login to your HomeServe account.
            </p>

            {/* ==================================================
                ERROR
            ================================================== */}

            {error && (
                <p>
                    {error}
                </p>
            )}

            {/* ==================================================
                LOGIN FORM
            ================================================== */}

            <form onSubmit={handleSubmit}>

                {/* EMAIL */}

                <div>
                    <label>
                        Email
                    </label>

                    <br />

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />
                </div>

                <br />

                {/* PASSWORD */}

                <div>
                    <label>
                        Password
                    </label>

                    <br />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />
                </div>

                <br />

                {/* ROLE */}

                <div>
                    <label>
                        Login As
                    </label>

                    <br />

                    <select
                        value={role}
                        onChange={(e) =>
                            setRole(e.target.value)
                        }
                    >
                        <option value="CUSTOMER">
                            Customer
                        </option>

                        <option value="PROVIDER">
                            Service Provider
                        </option>

                        <option value="ADMIN">
                            Admin
                        </option>
                    </select>
                </div>

                <br />

                {/* LOGIN BUTTON */}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            {/* ==================================================
                FORGOT PASSWORD
            ================================================== */}

            <p>
                <Link to="/forgot-password">
                    Forgot Password?
                </Link>
            </p>

            {/* ==================================================
                REGISTER
            ================================================== */}

            <p>
                Don't have an account?{" "}

                <Link to="/register">
                    Create Account
                </Link>
            </p>

        </div>
    );
}

export default Login;

