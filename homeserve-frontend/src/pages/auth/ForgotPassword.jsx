function ForgotPassword() {
    return (
        <div>
            {/* User enters email to receive reset OTP/link */}
            <h1>Forgot Password?</h1>

            <p>Enter your email address.</p>

            <input
                type="email"
                placeholder="Email Address"
            />

            <button>Continue</button>
        </div>
    );
}

export default ForgotPassword;