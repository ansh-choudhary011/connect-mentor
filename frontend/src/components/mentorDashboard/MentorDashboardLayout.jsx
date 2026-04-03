// src/components/mentorDashboard/MentorDashboardLayout.jsx
import React from "react";
import SidebarMentor from "./SidebarMentor";
import TopNav from "./TopNav";
import DashboardHeader from "../DashboardHeader";
import "bootstrap/dist/css/bootstrap.min.css";

const MentorDashboardLayout = ({
  user,
  activeTab,
  setActiveTab,
  notifications = [],
  children,
}) => {
  return (
    <div
      className="mentor-dashboard d-flex flex-column"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      {/* Global Header */}
      <DashboardHeader />

      {/* Main Dashboard Section */}
      <div
        className="d-flex"
        style={{
          flex: 1,
          gap: "16px",
          padding: "16px",
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            minWidth: "260px",
            maxWidth: "280px",
          }}
        >
          <SidebarMentor
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            notifications={notifications}
          />
        </div>

        {/* Main Content Area */}
        <div
          className="d-flex flex-column flex-grow-1"
          style={{
            gap: "16px",
            width: "100%",
          }}
        >
          {/* Top Navigation (Tab Switcher) */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
              padding: "12px 16px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
            }}
          >
            <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* Dynamic Page Content */}
          <div
            className="mentor-main-content"
            style={{
              background: "#ffffff",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              minHeight: "600px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              overflow: "auto",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboardLayout;
