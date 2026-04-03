import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Search,
  MessageCircle,
  FileText,
  Award,
  MessageSquare,
  Star,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

const StudentSidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menu = [
    { icon: <Home size={18} />, label: "Overview", path: "/student-dashboard/" },
    { icon: <Search size={18} />, label: "Find Mentors", path: "/student-dashboard/mentors" },
    { icon: <MessageCircle size={18} />, label: "My Sessions", path: "/student-dashboard/sessions" },
    { icon: <MessageSquare size={18} />, label: "Chat", path: "/student-dashboard/chat" },
    { icon: <FileText size={18} />, label: "Resources", path: "/student-dashboard/resources" },
    { icon: <Award size={18} />, label: "Achievements", path: "/student-dashboard/achievements" },
    { icon: <Star size={18} />, label: "Feedback", path: "/student-dashboard/feedback" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div
      className="d-flex flex-column justify-content-between"
      style={{
        width: "240px",
        height: "100vh",
        backgroundColor: "#0b0b0bef",
        color: "#f5f5f5",
        padding: "20px 15px",
        position: "fixed",
        top: 0,
        left: 0,
        borderRight: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* Logo */}
      <div className="mb-4 text-center">
        <img
          src="/images/connectLogo.png"
          alt="Connect-Mentor Logo"
          style={{ height: "50px", width: "50px", marginBottom: "10px" }}
        />
        <h5 className="fw-bold text-light mb-3">Connect Mentor</h5>

        {/* Menu Items */}
        <ul className="nav flex-column">
          {menu.map((item, idx) => (
            <li key={idx} className="nav-item mb-2">
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `d-flex align-items-center gap-2 px-3 py-2 rounded nav-link ${
                    isActive ? "active-link" : "text-light sidebar-link"
                  }`
                }
                style={{ textDecoration: "none", transition: "all 0.3s ease" }}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Logout Button */}
      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold"
          style={{ borderRadius: "10px" }}
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Embedded CSS */}
      <style>{`
        /* Hover effect for menu items */
        .sidebar-link {
          opacity: 0.85;
          color: #f5f5f5;
          transition: all 0.3s ease, box-shadow 0.3s ease;
        }
        .sidebar-link:hover {
          opacity: 1 !important;
          color: #0b0b0b !important;
          background-color: #00c6cf !important;
          transform: translateX(6px);
          box-shadow: 0 4px 15px rgba(0,198,207,0.4);
        }

        /* Active menu item */
        .active-link {
          background-color: #00c6cf !important;
          color: #0b0b0b !important;
          font-weight: 600;
          transform: translateX(6px);
          box-shadow: 0 4px 15px rgba(0,198,207,0.4);
        }

        /* Smooth icon scaling */
        .nav-link svg {
          transition: transform 0.3s ease;
        }
        .nav-link:hover svg {
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default StudentSidebar;
