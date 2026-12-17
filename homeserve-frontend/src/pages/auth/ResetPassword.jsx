function ResetPassword() {
    return (
        <div>
            {/* User creates a new password */}
            <h1>Reset Password</h1>

            <input
                type="password"
                placeholder="New Password"
            />

            <input
                type="password"
                placeholder="Confirm New Password"
            />

            <button>Reset Password</button>
        </div>
    );
}

export default ResetPassword;