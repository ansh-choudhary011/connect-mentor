import React, { useState, useEffect } from "react";
import { Bell, Clock, FileText, Award, MessageCircle } from "lucide-react";

const NotificationsPanel = () => {
  const [notifications, setNotifications] = useState([]);
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/notifications", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) return setNotifications([]);
        const data = await res.json();
        const mapped = data.map((n) => ({ id: n._id, type: n.type, title: n.title, description: n.description, time: n.time }));
        setNotifications(mapped);
      } catch (err) {
        setNotifications([]);
      }
    };
    fetchNotifications();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "session":
        return <Clock size={20} className="text-warning me-2" />;
      case "project":
        return <FileText size={20} className="text-info me-2" />;
      case "resource":
        return <FileText size={20} className="text-success me-2" />;
      case "achievement":
        return <Award size={20} className="text-danger me-2" />;
      case "message":
        return <MessageCircle size={20} className="text-primary me-2" />;
      default:
        return <Bell size={20} className="me-2" />;
    }
  };

  return (
    <div className="container bg-white shadow-sm rounded-4 p-4 my-4">
      <h2 className="text-[#04353D] fw-bold mb-4">Notifications 🔔</h2>

      {notifications.length > 0 ? (
        <ul className="list-group">
          {notifications.map((note) => (
            <li
              key={note.id}
              className="list-group-item d-flex align-items-start gap-3 mb-2 rounded-4 shadow-sm"
              style={{ backgroundColor: "#E3E6E9" }}
            >
              <div>{getIcon(note.type)}</div>
              <div>
                <h6 className="fw-semibold mb-1">{note.title}</h6>
                <p className="mb-1 text-muted">{note.description}</p>
                <small className="text-secondary">{note.time}</small>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-muted py-3">No notifications yet.</p>
      )}
    </div>
  );
};

export default NotificationsPanel;
