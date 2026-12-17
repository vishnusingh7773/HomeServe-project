// Link allows navigation to different registration pages
import { Link } from "react-router-dom";

function RegisterChoice() {
    return (
        <div>
            {/* Page heading */}
            <h1>Create Your Account</h1>

            <p>Choose how you want to use HomeServe.</p>

            {/* Customer registration */}
            <Link to="/register/customer">
                <button>I'm a Customer</button>
            </Link>

            {/* Provider registration */}
            <Link to="/register/provider">
                <button>I'm a Service Provider</button>
            </Link>
        </div>
    );
}

export default RegisterChoice;