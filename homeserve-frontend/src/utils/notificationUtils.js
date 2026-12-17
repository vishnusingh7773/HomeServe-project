// ==================================================
// ADD NOTIFICATION
// ==================================================

export const addNotification = (
    notification
) => {
    const existingNotifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    const newNotification = {
        id: Date.now(),

        title:
            notification.title ||
            "Notification",

        message:
            notification.message ||
            "",

        role:
            notification.role ||
            "CUSTOMER",

        bookingId:
            notification.bookingId ||
            null,

        read: false,

        createdAt:
            new Date().toISOString(),
    };

    const updatedNotifications = [
        newNotification,
        ...existingNotifications,
    ];

    localStorage.setItem(
        "notifications",
        JSON.stringify(
            updatedNotifications
        )
    );

    // Notify components in the same tab
    window.dispatchEvent(
        new Event(
            "notificationsUpdated"
        )
    );

    return newNotification;
};


// ==================================================
// GET NOTIFICATIONS
// ==================================================

export const getNotifications = (
    role = null
) => {
    const notifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    if (!role) {
        return notifications;
    }

    return notifications.filter(
        (notification) =>
            String(
                notification.role ||
                ""
            ).toUpperCase() ===
            String(role).toUpperCase()
    );
};


// ==================================================
// GET UNREAD COUNT
// ==================================================

export const getUnreadCount = (
    role = null
) => {
    const notifications =
        getNotifications(role);

    return notifications.filter(
        (notification) =>
            !notification.read
    ).length;
};


// ==================================================
// MARK ONE AS READ
// ==================================================

export const markNotificationAsRead = (
    notificationId
) => {
    const notifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    const updated =
        notifications.map(
            (notification) =>
                String(
                    notification.id
                ) ===
                String(
                    notificationId
                )
                    ? {
                        ...notification,
                        read: true,
                    }
                    : notification
        );

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );

    window.dispatchEvent(
        new Event(
            "notificationsUpdated"
        )
    );

    return updated;
};


// ==================================================
// MARK ALL AS READ
// ==================================================

export const markAllNotificationsAsRead = (
    role = null
) => {
    const notifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    const updated =
        notifications.map(
            (notification) => {

                const matchesRole =
                    !role ||
                    String(
                        notification.role ||
                        ""
                    ).toUpperCase() ===
                    String(
                        role
                    ).toUpperCase();

                if (
                    matchesRole
                ) {
                    return {
                        ...notification,
                        read: true,
                    };
                }

                return notification;
            }
        );

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );

    window.dispatchEvent(
        new Event(
            "notificationsUpdated"
        )
    );

    return updated;
};


// ==================================================
// DELETE NOTIFICATION
// ==================================================

export const deleteNotification = (
    notificationId
) => {
    const notifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    const updated =
        notifications.filter(
            (notification) =>
                String(
                    notification.id
                ) !==
                String(
                    notificationId
                )
        );

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );

    window.dispatchEvent(
        new Event(
            "notificationsUpdated"
        )
    );

    return updated;
};