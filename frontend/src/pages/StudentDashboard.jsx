import React from "react";
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../components/studentDashboard/DashboardLayout";

import StudentOverview from "../components/studentDashboard/StudentOverview";
import MentorSearchPanel from "../components/studentDashboard/MentorSearchPanel";
import ActiveSessions from "../components/studentDashboard/ActiveSessions";
import ResourcesPanel from "../components/studentDashboard/ResourcesPanel";
import AchievementsPanel from "../components/studentDashboard/AchievementsPanel";
import FeedbackPanel from "../components/studentDashboard/FeedbackPanel";
import Chat from "../components/studentDashboard/Chat";

const StudentDashboard = () => {
  return (
    <DashboardLayout>
      <div className="container-fluid">
        <Routes>
          <Route path="/" element={<StudentOverview />} />
          <Route path="mentors" element={<MentorSearchPanel />} />
          <Route path="sessions" element={<ActiveSessions />} />
          <Route path="resources" element={<ResourcesPanel />} />
          <Route path="achievements" element={<AchievementsPanel />} />
          <Route path="feedback" element={<FeedbackPanel />} />
          <Route path="chat" element={<Chat />} />
        </Routes>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;

