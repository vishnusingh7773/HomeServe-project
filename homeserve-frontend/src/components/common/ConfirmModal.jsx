function ConfirmModal({
                          title = "Confirm Action",
                          message = "Are you sure you want to continue?",
                          onConfirm,
                          onCancel,
                          confirmText = "Confirm",
                          cancelText = "Cancel",
                      }) {
    return (
        <div>
            <div>
                <h2>{title}</h2>

                <p>{message}</p>

                <button onClick={onCancel}>
                    {cancelText}
                </button>

                <button onClick={onConfirm}>
                    {confirmText}
                </button>
            </div>
        </div>
    );
}

export default ConfirmModal;