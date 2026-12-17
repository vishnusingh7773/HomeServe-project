import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Notifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] =
      useState([]);

  // ==========================================
  // LOAD NOTIFICATIONS
  // ==========================================

  const loadNotifications = () => {
    const savedNotifications =
        JSON.parse(
            localStorage.getItem(
                "notifications"
            )
        ) || [];

    setNotifications(
        savedNotifications
    );
  };

  useEffect(() => {
    loadNotifications();

    const refreshNotifications =
        () => {
          loadNotifications();
        };

    window.addEventListener(
        "notificationsUpdated",
        refreshNotifications
    );

    window.addEventListener(
        "storage",
        refreshNotifications
    );

    return () => {
      window.removeEventListener(
          "notificationsUpdated",
          refreshNotifications
      );

      window.removeEventListener(
          "storage",
          refreshNotifications
      );
    };
  }, []);

  // ==========================================
  // MARK AS READ
  // ==========================================

  const markAsRead = (id) => {
    const updated =
        notifications.map(
            (notification) =>
                notification.id === id
                    ? {
                      ...notification,
                      read: true,
                    }
                    : notification
        );

    setNotifications(updated);

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );
  };

  // ==========================================
  // MARK ALL AS READ
  // ==========================================

  const markAllAsRead = () => {
    const updated =
        notifications.map(
            (notification) => ({
              ...notification,
              read: true,
            })
        );

    setNotifications(updated);

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );
  };

  // ==========================================
  // DELETE NOTIFICATION
  // ==========================================

  const deleteNotification = (id) => {
    const updated =
        notifications.filter(
            (notification) =>
                notification.id !== id
        );

    setNotifications(updated);

    localStorage.setItem(
        "notifications",
        JSON.stringify(updated)
    );
  };

  const unreadCount =
      notifications.filter(
          (notification) =>
              !notification.read
      ).length;

  // ==========================================
  // UI
  // ==========================================

  return (
      <div className="page-container">

        <div className="page-header">

          <h1>
            Notifications
          </h1>

          <p>
            Stay updated about your
            bookings and services.
          </p>

        </div>

        <div className="notification-toolbar">

                <span>
                    {unreadCount} unread
                </span>

          {unreadCount > 0 && (
              <button
                  type="button"
                  onClick={
                    markAllAsRead
                  }
              >
                Mark All as Read
              </button>
          )}

        </div>

        {notifications.length > 0 ? (
            <div className="notification-list">

              {notifications.map(
                  (
                      notification
                  ) => (
                      <div
                          key={
                            notification.id
                          }
                          className={`notification-card ${
                              notification.read
                                  ? "notification-read"
                                  : "notification-unread"
                          }`}
                      >

                        <div>

                          <h3>
                            {notification.title ||
                                "Notification"}
                          </h3>

                          <p>
                            {notification.message ||
                                ""}
                          </p>

                          {notification.createdAt && (
                              <small>
                                {new Date(
                                    notification.createdAt
                                ).toLocaleString()}
                              </small>
                          )}

                        </div>

                        <div className="notification-actions">

                          {!notification.read && (
                              <button
                                  type="button"
                                  onClick={() =>
                                      markAsRead(
                                          notification.id
                                      )
                                  }
                              >
                                Mark Read
                              </button>
                          )}

                          {notification.bookingId && (
                              <button
                                  type="button"
                                  onClick={() =>
                                      navigate(
                                          "/customer/bookings"
                                      )
                                  }
                              >
                                View Booking
                              </button>
                          )}

                          <button
                              type="button"
                              onClick={() =>
                                  deleteNotification(
                                      notification.id
                                  )
                              }
                          >
                            Delete
                          </button>

                        </div>

                      </div>
                  )
              )}

            </div>
        ) : (
            <div className="empty-state">

              <h2>
                No Notifications
              </h2>

              <p>
                You're all caught up!
              </p>

              <button
                  type="button"
                  onClick={() =>
                      navigate(
                          "/customer/services"
                      )
                  }
              >
                Browse Services
              </button>

            </div>
        )}

      </div>
  );
}

export default Notifications;