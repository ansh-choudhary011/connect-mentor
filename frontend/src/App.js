import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import MentorDashboard from './pages/MentorDashboard';
import MentorVerificationPage from './pages/MentorVerification';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './routes/ProtectedRoute';
import './styles/App.css';
import Home from './pages/Home';
import NotificationsPanel from './components/studentDashboard/NotificationPanel';
import Contact from './pages/Contact';
import About from './pages/About';
import Blog from './pages/Blog';
import SuccessStroies from './pages/SuccessStroies';




// Using a dedicated Home page component in ./pages/Home

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/success" element={<SuccessStroies />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/notifications" element={<NotificationsPanel />} />
        


        <Route 
        path="/student-dashboard/*"
        element={
          <ProtectedRoute roles={["student"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
        />

        <Route path="/mentor-dashboard" element={
          <ProtectedRoute roles={["mentor"]}>
            <MentorDashboard />
          </ProtectedRoute>
        } />

        <Route path="/mentor-verification" element={
          <ProtectedRoute roles={["mentor"]}>
            <MentorVerificationPage />
          </ProtectedRoute>
        } />

        <Route path="/admin-dashboard" element={
          <ProtectedRoute roles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="*" element={
          <div className="error-page">
            <h1>404 - Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <Link to="/" className="btn-primary">Go Home</Link>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;
