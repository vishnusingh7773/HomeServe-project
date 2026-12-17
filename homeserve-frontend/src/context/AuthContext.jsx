import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

// ==================================================
// AUTH CONTEXT
// ==================================================
//
// This manages the currently logged-in user.
//
// Current frontend stage:
// - User data is stored in localStorage.
// - Login API will be connected later.
// - Customer and Provider have different roles.
//
// Roles:
// CUSTOMER
// PROVIDER
// ADMIN
// ==================================================

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const navigate = useNavigate();

    // ==================================================
    // GET SAVED USER
    // ==================================================

    const getSavedUser = () => {
        const savedUser = localStorage.getItem("user");

        if (!savedUser) {
            return null;
        }

        try {
            return JSON.parse(savedUser);
        } catch {
            return null;
        }
    };

    // Currently logged-in user
    const [user, setUser] = useState(getSavedUser);

    // ==================================================
    // LOGIN
    // ==================================================

    const login = (userData, token = null) => {
        // Save user information
        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        // Save authentication token when backend provides it
        if (token) {
            localStorage.setItem("token", token);
        }

        setUser(userData);

        // Redirect according to role
        if (userData.role === "CUSTOMER") {
            navigate("/customer");
        } else if (userData.role === "PROVIDER") {
            navigate("/provider");
        } else if (userData.role === "ADMIN") {
            navigate("/admin");
        }
    };

    // ==================================================
    // LOGOUT
    // ==================================================

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setUser(null);

        navigate("/login");
    };

    // ==================================================
    // AUTH STATUS
    // ==================================================

    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// ==================================================
// CUSTOM AUTH HOOK
// ==================================================

export function useAuth() {
    return useContext(AuthContext);
}




