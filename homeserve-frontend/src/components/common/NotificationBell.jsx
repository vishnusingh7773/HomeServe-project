
import { useEffect, useState } from "react";

function NotificationBell() {
  const [notifications, setNotifications] =
    useState([]);

  const [open, setOpen] =
    useState(false);

  useEffect(() => {
    loadNotifications();

    window.addEventListener(
      "notificationsUpdated",
      loadNotifications
    );

    return () => {
      window.removeEventListener(
        "notificationsUpdated",
        loadNotifications
      );
    };
  }, []);

  const loadNotifications = () => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "notifications"
        )
      ) || [];

    setNotifications(saved);
  };

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length;

  const markAllRead = () => {
    const updated =
      notifications.map(
        (notification) => ({
          ...notification,
          read: true,
        })
      );

    localStorage.setItem(
      "notifications",
      JSON.stringify(updated)
    );

    setNotifications(updated);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          setOpen(!open)
        }
      >
        🔔
        {unreadCount > 0 &&
          ` (${unreadCount})`}
      </button>

      {open && (
        <div>
          <h3>
            Notifications
          </h3>

          {notifications.length === 0 ? (
            <p>
              No notifications.
            </p>
          ) : (
            <div>
              {notifications.map(
                (notification) => (
                  <div
                    key={
                      notification.id
                    }
                  >
                    <p>
                      <strong>
                        {notification.title}
                      </strong>
                    </p>

                    <p>
                      {notification.message}
                    </p>

                    <small>
                      {notification.createdAt}
                    </small>

                    <hr />
                  </div>
                )
              )}
            </div>
          )}

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllRead}
            >
              Mark all as read
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;

