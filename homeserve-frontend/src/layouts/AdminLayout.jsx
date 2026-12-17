import { useState } from "react";
import {
    NavLink,
    Outlet,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminLayout() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();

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

                    <h2>
                        HomeServe Admin
                    </h2>

                </div>


                <div className="header-right">

          <span>
            {user?.name || "Admin"}
          </span>

                    <button
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* Navigation */}

            <nav
                className={`sidebar ${
                    menuOpen
                        ? "sidebar-open"
                        : ""
                }`}
            >

                <NavLink
                    to="/admin"
                    end
                    onClick={closeMenu}
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/admin/users"
                    onClick={closeMenu}
                >
                    Users
                </NavLink>

                <NavLink
                    to="/admin/providers"
                    onClick={closeMenu}
                >
                    Providers
                </NavLink>

                <NavLink
                    to="/admin/services"
                    onClick={closeMenu}
                >
                    Services
                </NavLink>

                <NavLink
                    to="/admin/bookings"
                    onClick={closeMenu}
                >
                    Bookings
                </NavLink>

                <NavLink
                    to="/admin/reviews"
                    onClick={closeMenu}
                >
                    Reviews
                </NavLink>

            </nav>


            {/* Main Content */}

            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default AdminLayout;