function VerifyOTP() {
    return (
        <div>
            {/* OTP verification page */}
            <h1>Verify OTP</h1>

            <p>Enter the OTP sent to your email/phone.</p>

            <input
                type="text"
                placeholder="Enter OTP"
                maxLength="6"
            />

            <button>Verify OTP</button>

            <button>Resend OTP</button>
        </div>
    );
}

export default VerifyOTP;