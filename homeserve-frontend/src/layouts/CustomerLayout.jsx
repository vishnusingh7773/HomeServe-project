import { useState } from "react";
import {
    NavLink,
    Outlet,
    useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function CustomerLayout() {
    const {
        logout,
        user,
    } = useAuth();

    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] =
        useState(false);

    const handleLogout = () => {
        logout();

        navigate("/login");
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <div className="app-layout">

            {/* =========================================
                HEADER
            ========================================= */}

            <header className="app-header">

                <div className="header-left">

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() =>
                            setMenuOpen(
                                !menuOpen
                            )
                        }
                        aria-label="Toggle menu"
                    >
                        ☰
                    </button>

                    <h2>
                        HomeServe
                    </h2>

                </div>


                <div className="header-right">

                    <span>
                        👋{" "}
                        {user?.name ||
                            "Customer"}
                    </span>

                    <button
                        type="button"
                        onClick={
                            handleLogout
                        }
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* =========================================
                SIDEBAR
            ========================================= */}

            <nav
                className={`sidebar ${
                    menuOpen
                        ? "sidebar-open"
                        : ""
                }`}
            >

                <NavLink
                    to="/customer"
                    end
                    onClick={closeMenu}
                >
                    🏠 Dashboard
                </NavLink>


                <NavLink
                    to="/customer/services"
                    onClick={closeMenu}
                >
                    🔎 Services
                </NavLink>


                <NavLink
                    to="/customer/bookings"
                    onClick={closeMenu}
                >
                    📋 My Bookings
                </NavLink>


                <NavLink
                    to="/customer/notifications"
                    onClick={closeMenu}
                >
                    🔔 Notifications
                </NavLink>


                <NavLink
                    to="/customer/profile"
                    onClick={closeMenu}
                >
                    👤 Profile
                </NavLink>

            </nav>


            {/* =========================================
                PAGE CONTENT
            ========================================= */}

            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default CustomerLayout;