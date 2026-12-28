
import React, { useEffect, useState } from "react";
import {
  getPendingUsers,
  updateUserStatus
} from "../services/api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const data = await getPendingUsers();
      setUsers(data);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDecision = async (id, status) => {
    try {
      await updateUserStatus(id, status);
      setMessage(`Account ${status} successfully.`);
      await loadUsers();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main style={{
      maxWidth: "900px",
      margin: "40px auto",
      padding: "20px"
    }}>
      <h1 style={{ color: "#789477" }}>Bloom Admin Dashboard 🌷</h1>
      <p>Review new account registrations.</p>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading registrations...</p>
      ) : users.length === 0 ? (
        <p>No pending registrations right now. 🌸</p>
      ) : (
        users.map((user) => (
          <div
            key={user.id}
            style={{
              padding: "18px",
              marginBottom: "15px",
              border: "1px solid #eadde4",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px"
            }}
          >
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <small>
                Registered: {new Date(user.created_at).toLocaleDateString()}
              </small>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => handleDecision(user.id, "approved")}
              >
                Approve
              </button>

              <button
                onClick={() => handleDecision(user.id, "rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </main>
  );
}

export default Admin;
