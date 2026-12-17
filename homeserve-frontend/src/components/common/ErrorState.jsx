function ErrorState({
                        message = "Something went wrong.",
                        onRetry,
                    }) {
    return (
        <div>
            <h2>Something went wrong</h2>

            <p>{message}</p>

            {onRetry && (
                <button onClick={onRetry}>
                    Try Again
                </button>
            )}
        </div>
    );
}

export default ErrorState;