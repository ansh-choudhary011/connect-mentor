import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext"; // ✅ get user dynamically
import { User, BookOpen, Users, FileText, Trophy, GraduationCap } from "lucide-react";

const StudentOverview = () => {
  const { user } = useAuth(); // get logged-in student
  const [profilePic, setProfilePic] = useState(null);

  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  if (!user) return <p>Loading...</p>; // fallback

  return (
    <div className="container-fluid px-4 py-5 bg-[#E3E6E9] min-h-screen">
      {/* Title */}
      <h2 className="fw-bold text-[#04353D] mb-5 d-flex align-items-center">
        <GraduationCap className="me-2" size={32} color="#5AC5C8" />
        Student Overview
      </h2>

      {/* Profile Card */}
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden mb-5">
        <div
          className="p-4 text-white"
          style={{ background: "linear-gradient(135deg, #5AC5C8 0%, #04353D 100%)" }}
        >
          <div className="d-flex align-items-center flex-wrap">
            {/* Profile Picture */}
            <div
              className="bg-white rounded-circle d-flex align-items-center justify-content-center me-4 overflow-hidden position-relative"
              style={{ width: "90px", height: "90px", cursor: "pointer" }}
            >
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-100 h-100"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <User size={45} className="text-[#04353D]" />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleProfileChange}
                className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
              />
            </div>

            <div>
              <h3 className="fw-bold mb-1">{user.firstName} {user.lastName}</h3>
              <p className="mb-1">{user.gradeLevel?.replace("_", " ")}</p>
              <p className="mb-0">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats (still static for now, can fetch later) */}
      <div className="row g-4">
        {[
          { icon: <BookOpen size={28} color="#5AC5C8" />, label: "Active Sessions", value: 0 },
          { icon: <Users size={28} color="#04353D" />, label: "Mentors Connected", value: 0 },
          { icon: <FileText size={28} color="#5AC5C8" />, label: "Files Uploaded", value: 0 },
          { icon: <Trophy size={28} color="#FFB800" />, label: "Tokens Earned", value: 0 },
        ].map((stat, idx) => (
          <div className="col-md-3 col-sm-6" key={idx}>
            <div className="card text-center border-0 shadow-sm stat-card rounded-4 bg-white">
              <div className="card-body py-4">
                <div className="mb-2">{stat.icon}</div>
                <h6 className="fw-semibold text-muted mb-1">{stat.label}</h6>
                <h3 className="fw-bold text-[#04353D]">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Motivational Message */}
      <div
        className="alert mt-5 shadow-sm border-0 rounded-4 py-3 px-4"
        style={{ fontSize: "1rem", background: "#5AC5C8", color: "#04353D" }}
      >
        🌟 Keep going, <strong>{user.firstName}</strong>! You’ve made solid progress — stay consistent 🚀
      </div>

      {/* Styles */}
      <style>{`
        .stat-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .stat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default StudentOverview;
