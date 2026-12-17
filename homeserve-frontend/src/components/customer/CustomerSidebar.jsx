import { NavLink } from "react-router-dom";

function CustomerSidebar() {
    return (
        <aside>
            {/* Customer navigation */}
            <h3>Customer Menu</h3>

            <nav>
                {/* Dashboard */}
                <NavLink to="/customer">
                    Dashboard
                </NavLink>

                {/* Services */}
                <NavLink to="/customer/services">
                    Services
                </NavLink>

                {/* Bookings */}
                <NavLink to="/customer/bookings">
                    My Bookings
                </NavLink>

                {/* Providers */}
                <NavLink to="/customer/providers">
                    Providers
                </NavLink>

                {/* Wallet */}
                <NavLink to="/customer/wallet">
                    Wallet
                </NavLink>

                {/* Notifications */}
                <NavLink to="/customer/notifications">
                    Notifications
                </NavLink>

                {/* Profile */}
                <NavLink to="/customer/profile">
                    Profile
                </NavLink>
            </nav>
        </aside>
    );
}

export default CustomerSidebar;