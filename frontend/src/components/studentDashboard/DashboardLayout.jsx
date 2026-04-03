import React from "react";
import StudentSidebar from "./StudentSidebar";
import DashboardHeader from "../DashboardHeader";

const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex" style={{ backgroundColor: "#f6f8fa", minHeight: "100vh" }}>
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content Area */}
      <div
        className="flex-grow-1"
        style={{
          marginLeft: "240px", // match sidebar width
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          backgroundColor: "#f6f8fa",
        }}
      >
        {/* ✅ Keep only the DashboardHeader (remove extra title) */}
        <DashboardHeader />

        {/* Main Dashboard Content */}
        <main
          className="flex-grow-1 p-4"
          style={{
            backgroundColor: "#f6f8fa",
            overflowY: "auto",
            paddingBottom: "50px",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

