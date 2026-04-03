import React from "react";

// Modern, clean Notifications component
const Notifications = ({ items = [], onMarkRead }) => {
  return (
    <div
      style={{
        maxWidth: 820,
        margin: "20px auto",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: 6 }}>Notifications</h2>
      <p style={{ color: "#555", marginBottom: 16 }}>
        Your recent notifications.
      </p>

      {items.length === 0 ? (
        <div
          style={{
            color: "#666",
            padding: "16px",
            background: "#fafafa",
            borderRadius: 10,
            border: "1px solid #eee",
            textAlign: "center",
          }}
        >
          No notifications.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map((n, i) => (
            <div
              key={i}
              style={{
                padding: "14px 16px",
                background: "white",
                border: "1px solid #e5e5e5",
                borderRadius: 10,
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ fontSize: 15 }}>{n.text}</div>

              <button
                onClick={() => onMarkRead && onMarkRead(n)}
                style={{
                  padding: "6px 12px",
                  background: "#4A90E2",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                Mark as Read
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
