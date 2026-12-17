import { useState } from "react";
import {
    NavLink,
    Outlet,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProviderLayout() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <div className="app-layout">

            {/* Header */}
            <header className="app-header">

                <div className="header-left">

                    <button
                        className="mobile-menu-button"
                        onClick={() =>
                            setMenuOpen(!menuOpen)
                        }
                    >
                        ☰
                    </button>

                    <h2>HomeServe Provider</h2>

                </div>

                <div className="header-right">

          <span>
            {user?.name || "Provider"}
          </span>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </header>


            {/* Navigation */}
            <nav
                className={`sidebar ${
                    menuOpen ? "sidebar-open" : ""
                }`}
            >

                <NavLink
                    to="/provider"
                    end
                    onClick={closeMenu}
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/provider/requests"
                    onClick={closeMenu}
                >
                    Requests
                </NavLink>

                <NavLink
                    to="/provider/jobs"
                    onClick={closeMenu}
                >
                    My Jobs
                </NavLink>

                <NavLink
                    to="/provider/earnings"
                    onClick={closeMenu}
                >
                    Earnings
                </NavLink>

                <NavLink
                    to="/provider/reviews"
                    onClick={closeMenu}
                >
                    Reviews
                </NavLink>

                <NavLink
                    to="/provider/profile"
                    onClick={closeMenu}
                >
                    Profile
                </NavLink>

            </nav>


            {/* Main Content */}
            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default ProviderLayout;