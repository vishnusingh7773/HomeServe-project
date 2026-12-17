// Link is used for navigation between pages
import { Link } from "react-router-dom";

function Landing() {
    return (
        <div>
            {/* ================= HERO SECTION ================= */}
            <section>
                <h1>HomeServe</h1>
                <p>Home services at your doorstep.</p>

                {/* Clicking this opens the Login page */}
                <Link to="/login">
                    <button>Find a Service</button>
                </Link>
            </section>

            {/* ================= POPULAR SERVICES ================= */}
            <section>
                <h2>Popular Services</h2>

                <div>
                    <button>Cleaning</button>
                    <button>Plumbing</button>
                    <button>AC Repair</button>
                    <button>Electrical</button>
                </div>
            </section>

            {/* ================= WHY HOMESERVE ================= */}
            <section>
                <h2>Why Choose HomeServe?</h2>

                <ul>
                    <li>Verified Service Providers</li>
                    <li>Secure Payments</li>
                    <li>Easy Booking</li>
                </ul>
            </section>
        </div>
    );
}

export default Landing;