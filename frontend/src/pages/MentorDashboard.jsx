import React, { useState } from 'react';
import MentorDashboardLayout from '../components/mentorDashboard/MentorDashboardLayout';
import ProfileManagement from '../components/mentorDashboard/ProfileManagement';
import StudentInteraction from '../components/mentorDashboard/StudentInteraction';
import StudentQueries from '../components/mentorDashboard/StudentQueries';
import MentorChat from '../components/mentorDashboard/MentorChat';
import FeedbackRatings from '../components/mentorDashboard/FeedbackRatings';
import EarningsPayments from '../components/mentorDashboard/EarningsPayments';
import PerformanceAnalytics from '../components/mentorDashboard/PerformanceAnalytics';
import MentorshipTools from '../components/mentorDashboard/MentorshipTools';
import Notifications from '../components/mentorDashboard/Notifications';
import AccountSettings from '../components/mentorDashboard/AccountSettings';
import ActivityFeed from '../components/mentorDashboard/ActivityFeed';
import OverviewPanel from '../components/mentorDashboard/OverviewPanel';
import MySessions from '../components/mentorDashboard/MySessions';
import { useAuth } from '../contexts/AuthContext';

const MentorDashboard = () => {
  const [active, setActive] = useState('Overview');
  const { user, updateUser } = useAuth();

  if (!user) return null;

  // 🔥 CORE DYNAMIC STATES
  const [sessions, setSessions] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [conversations, setConversations] = useState({});

  const [requests, setRequests] = useState([
    { id: 'r1', studentName: 'Alice', subject: 'React' },
    { id: 'r2', studentName: 'Bob', subject: 'DSA' }
  ]);

  const [queries, setQueries] = useState([
    {
      id: 'q1',
      projectName: 'AgriTrade',
      urgency: 'High',
      description: 'Need help with MERN API integration',
      status: 'pending'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      text: 'New student request received',
      type: 'request',
      date: new Date().toISOString()
    }
  ]);

  const [feedback] = useState([]);
  const [earnings] = useState({ total: 1200, pending: 200 });
  const [analytics] = useState({ sessions: 0, rating: 4.9 });
  const [resources] = useState([{ title: 'Session Template', url: '#' }]);
  const [activity] = useState([]);

  // ✅ Accept Request → Create Session
  const handleAcceptRequest = (request) => {
    const newSession = {
      id: `s${Date.now()}`,
      student: request.studentName,
      topic: request.subject,
      time: new Date().toISOString(),
      status: 'scheduled',
      isLive: false,
    };

    setSessions(prev => [...prev, newSession]);
    setRequests(prev => prev.filter(r => r.id !== request.id));
  };

  // ✅ Open Chat from Interaction
  const handleOpenChat = (student) => {
    setSelectedStudent(student);
    setActive('Chat');
  };

  // ✅ Send Message (Chat Logic)
  const handleSendMessage = (student, message) => {
    setConversations(prev => ({
      ...prev,
      [student.id]: [...(prev[student.id] || []), message],
    }));
  };

  const handleJoinSession = (session) => {
    setSessions(prev =>
      prev.map(s =>
        s.id === session.id ? { ...s, isLive: true, status: 'ongoing' } : s
      )
    );
  };

  const handleMarkNotificationRead = (notif) => {
    setNotifications(prev => prev.filter(n => n.id !== notif.id));
  };

  const overviewStats = {
    sessionsCompleted: sessions.filter(s => s.status === 'completed').length,
    activeStudents: sessions.length,
    earnings: `₹${earnings.total}`,
    rating: analytics.rating,
    pendingRequests: requests.length
  };

  // 🎯 TAB RENDER ENGINE (FIXED)
  const renderActive = () => {
    switch (active) {
      case 'Overview':
        return <OverviewPanel stats={overviewStats} />;

      case 'Interaction':
        return (
          <StudentInteraction
            requests={requests}
            onAccept={handleAcceptRequest}
            onMessage={handleOpenChat} // 🔥 CONNECTED TO CHAT
          />
        );

      case 'Chat':
        return (
          <MentorChat
            selectedStudent={selectedStudent}
            conversations={conversations}
            onSendMessage={handleSendMessage}
          />
        );

      case 'Student Queries':
        return (
          <StudentQueries
            queries={queries}
            onReply={(q, msg) => console.log('Reply:', q, msg)}
            onResolve={(q) =>
              setQueries(prev =>
                prev.map(item =>
                  item.id === q.id ? { ...item, status: 'answered' } : item
                )
              )
            }
          />
        );

      case 'My Sessions':
        return (
          <MySessions
            sessions={sessions}
            onJoin={handleJoinSession}
          />
        );

      case 'Profile':
        return (
          <ProfileManagement
            initial={user}
            onSave={(p) => updateUser(p)}
          />
        );

      case 'Feedback':
        return <FeedbackRatings feedback={feedback} />;

      case 'Earnings':
        return <EarningsPayments earnings={earnings} />;

      case 'Analytics':
        return <PerformanceAnalytics data={analytics} />;

      case 'Tools':
        return <MentorshipTools resources={resources} />;

      case 'Notifications':
        return (
          <Notifications
            items={notifications}
            onMarkRead={handleMarkNotificationRead}
          />
        );

      case 'Activity Feed':
        return <ActivityFeed interactions={activity} />;

      case 'Settings':
        return (
          <AccountSettings
            user={user}
            initial={user?.settings}
            onSave={(data) => console.log("Saving settings:", data)}
          />
        );

      default:
        return <OverviewPanel stats={overviewStats} />;
    }
  };

  return (
    <MentorDashboardLayout
      user={user}
      activeTab={active}
      setActiveTab={setActive}
      notifications={notifications}
    >
      {renderActive()}
    </MentorDashboardLayout>
  );
};

export default MentorDashboard;
