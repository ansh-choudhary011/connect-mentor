import React, { useEffect, useState } from "react";
import { MessageCircle, Video, Clock } from "lucide-react";

const ActiveSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/student/sessions", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });

        if (!res.ok) {
          setSessions([]);
          setLoading(false);
          return;
        }

        const data = await res.json();

        // Map mentor name properly - handle both formats
        const mapped = (data || []).map((s, idx) => ({
          id: s._id || idx,
          mentor:
            s.mentorId?.name ||
            `${s.mentorId?.firstName || ""} ${s.mentorId?.lastName || ""}`.trim() ||
            "Unknown Mentor",
          topic: s.topic || "N/A",
          date: s.date ? new Date(s.date).toLocaleDateString() : "N/A",
          time: s.time || "N/A",
          status: s.status || "Scheduled",
        }));

        setSessions(mapped);
      } catch (err) {
        console.error("Error fetching sessions:", err);
        setSessions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  if (loading) {
    return (
      <div className="container bg-[#E3E6E9] shadow-sm rounded-4 p-4 my-4">
        <h2 className="mb-4 text-[#04353D] fw-bold">My Active Sessions</h2>
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading sessions...</p>
        </div>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="container bg-[#E3E6E9] shadow-sm rounded-4 p-4 my-4">
        <h2 className="mb-4 text-[#04353D] fw-bold">My Active Sessions</h2>
        <div
          className="alert alert-info text-center py-5"
          style={{
            backgroundColor: "#d1ecf1",
            color: "#0c5460",
            border: "1px solid #bee5eb",
          }}
        >
          <p className="mb-0">
            No sessions scheduled yet. Connect with a mentor to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container bg-[#E3E6E9] shadow-sm rounded-4 p-4 my-4">
      <h2 className="mb-4 text-[#04353D] fw-bold">My Active Sessions</h2>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead style={{ backgroundColor: "#D9E9EE" }}>
            <tr>
              <th>#</th>
              <th>Mentor</th>
              <th>Topic</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session, index) => (
              <tr key={session.id}>
                <td>{index + 1}</td>
                <td className="text-[#04353D]">{session.mentor}</td>
                <td className="text-[#04353D]">{session.topic}</td>
                <td className="text-[#04353D]">{session.date}</td>
                <td className="text-[#04353D]">{session.time}</td>
                <td>
                  <span
                    className={`badge`}
                    style={{
                      backgroundColor:
                        session.status === "Ongoing"
                          ? "#5AC5C8"
                          : session.status === "Scheduled"
                          ? "#FFC107"
                          : "#B0B0B0",
                      color: session.status === "Scheduled" ? "#04353D" : "#04353D",
                    }}
                  >
                    {session.status}
                  </span>
                </td>
                <td>
                  {session.status === "Ongoing" && (
                    <>
                      <button
                        className="btn btn-sm me-2"
                        style={{ backgroundColor: "#5AC5C8", color: "#04353D" }}
                      >
                        <Video size={16} className="me-1" />
                        Join
                      </button>
                      <button
                        className="btn btn-sm"
                        style={{
                          backgroundColor: "transparent",
                          border: "1px solid #5AC5C8",
                          color: "#04353D",
                        }}
                      >
                        <MessageCircle size={16} className="me-1" />
                        Chat
                      </button>
                    </>
                  )}
                  {session.status === "Scheduled" && (
                    <button
                      className="btn btn-sm"
                      style={{
                        backgroundColor: "transparent",
                        border: "1px solid #FFC107",
                        color: "#04353D",
                      }}
                    >
                      <Clock size={16} className="me-1" />
                      Reminder
                    </button>
                  )}
                  {session.status === "Completed" && (
                    <button
                      className="btn btn-sm"
                      style={{
                        backgroundColor: "transparent",
                        border: "1px solid #B0B0B0",
                        color: "#04353D",
                      }}
                    >
                      View Summary
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActiveSessions;
