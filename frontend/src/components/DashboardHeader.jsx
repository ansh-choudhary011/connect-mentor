import React from "react";
import { Bell, User, LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const DashboardHeader = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  // 🔥 DYNAMIC ROLE-BASED DASHBOARD ROUTE
  const getDashboardRoute = () => {
    if (!user) return "/login";
    return user.role === "mentor"
      ? "/mentor-dashboard"
      : "/student-dashboard";
  };

  const handleProfileClick = () => {
    navigate(getDashboardRoute());
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleNotificationClick = () => {
    navigate("/notifications");
  };

  // 🔥 FIXED NAME (MATCHES YOUR MONGODB SCHEMA)
  const displayName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
    : "User";

  const roleLabel = user?.role === "mentor" ? "Mentor" : "Student";

  return (
    <nav
      className="navbar shadow-sm px-3 py-2 sticky-top d-flex align-items-center"
      style={{
        backgroundColor: "#04353D",
        borderBottom: "1px solid #e6e6e6",
        height: "64px",
        zIndex: 100,
      }}
    >
      {/* Left: Hamburger + Brand */}
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-light d-md-none p-2 rounded-circle"
          onClick={toggleSidebar}
          style={{ width: "42px", height: "42px" }}
        >
          <Menu size={20} color="#008b94" />
        </button>

        <span
          className="fw-bold fs-5 ms-2"
          style={{
            color: "#ffffff",
            letterSpacing: "0.3px",
            cursor: "pointer",
          }}
          onClick={() => navigate(getDashboardRoute())} // ✅ FIXED
        >
          🎓 Guidance Platform
        </span>
      </div>

      {/* Right Section */}
      <div className="ms-auto d-flex align-items-center gap-3">
        {/* Notifications */}
        <button
          className="btn btn-light border-0 rounded-circle position-relative"
          style={{
            width: "42px",
            height: "42px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
          }}
          onClick={handleNotificationClick}
        >
          <Bell size={20} color="#008b94" />
        </button>

        {/* Profile Dropdown */}
        <div className="dropdown">
          <button
            className="btn btn-white dropdown-toggle d-flex align-items-center px-3 py-2 shadow-sm"
            type="button"
            id="profileDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{
              borderRadius: "10px",
              fontWeight: 600,
              color: "#333",
              border: "1px solid #e6e6e6",
              backgroundColor: "#fff",
            }}
          >
            <User size={18} className="me-2" color="#00c6cf" />
            <span>
              {displayName} ({roleLabel})
            </span>
          </button>

          <ul
            className="dropdown-menu dropdown-menu-end shadow-sm mt-2"
            aria-labelledby="profileDropdown"
            style={{ borderRadius: "10px", border: "none" }}
          >
            <li>
              <button className="dropdown-item" onClick={handleProfileClick}>
                My Dashboard
              </button>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <button
                className="dropdown-item text-danger d-flex align-items-center"
                onClick={handleLogout}
              >
                <LogOut size={16} className="me-2" />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>

      <style>{`
        .btn-white:hover {
          background-color: #f8f9fa !important;
        }
        .dropdown-item:hover {
          background-color: #e8f6f8 !important;
          color: #00a5ad !important;
        }
      `}</style>
    </nav>
  );
};

export default DashboardHeader;
