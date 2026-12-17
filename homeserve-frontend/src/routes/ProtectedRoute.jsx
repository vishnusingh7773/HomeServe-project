
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRole }) {
    const { user, isAuthenticated } = useAuth();
    const location = useLocation();

    // ==================================================
    // NOT LOGGED IN
    // ==================================================

    if (!isAuthenticated || !user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    // ==================================================
    // NORMALIZE ROLE
    // ==================================================

    const userRole = String(user.role || "")
        .trim()
        .toUpperCase();

    const requiredRole = String(allowedRole || "")
        .trim()
        .toUpperCase();

    // ==================================================
    // WRONG ROLE
    // ==================================================

    if (
        requiredRole &&
        userRole !== requiredRole
    ) {
        switch (userRole) {
            case "CUSTOMER":
                return (
                    <Navigate
                        to="/customer"
                        replace
                    />
                );

            case "PROVIDER":
                return (
                    <Navigate
                        to="/provider"
                        replace
                    />
                );

            case "ADMIN":
                return (
                    <Navigate
                        to="/admin"
                        replace
                    />
                );

            default:
                return (
                    <Navigate
                        to="/login"
                        replace
                    />
                );
        }
    }

    // ==================================================
    // AUTHORIZED USER
    // ==================================================

    return children;
}

export default ProtectedRoute;

