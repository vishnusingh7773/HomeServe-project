
import { useEffect, useState } from "react";

function AdminUsers() {
  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    loadUsers();
  }, []);


  const loadUsers = () => {
    const savedUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    setUsers(savedUsers);
  };

  const removeUser = (userId) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to remove this user?"
      );

    if (!confirmed) {
      return;
    }

    const updatedUsers =
      users.filter(
        (user) =>
          user.id !== userId
      );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    setUsers(updatedUsers);
  };

  return (
    <div>
      <h1>User Management</h1>

      <p>
        View and manage registered users.
      </p>

      <p>
        Total Users: {users.length}
      </p>

      {users.length > 0 ? (
        <div>
          {users.map((user, index) => (
            <div
              key={
                user.id || index
              }
            >
              <hr />

              <h2>
                {user.name ||
                  "Unnamed User"}
              </h2>

              <p>
                Email:{" "}
                {user.email ||
                  "Not available"}
              </p>

              <p>
                Phone:{" "}
                {user.phone ||
                  "Not available"}
              </p>

              <p>
                Role:{" "}
                {user.role ||
                  "CUSTOMER"}
              </p>

              <button
                onClick={() =>
                  removeUser(
                    user.id
                  )
                }
              >
                Remove User
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h2>No Users Found</h2>

          <p>
            Registered users will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;

