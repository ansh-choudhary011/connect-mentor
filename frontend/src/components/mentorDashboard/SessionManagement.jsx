import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Session Management - Mentor Dashboard Component
const SessionManagement = ({ sessions = [], onCreate, onCancel }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleCreate = () => {
    if (!title.trim() || !date) return;

    if (onCreate) {
      onCreate({
        title: title.trim(),
        date,
        status: "scheduled",
      });
    }

    setTitle("");
    setDate("");
  };

  return (
    <div className="container my-4">
      <div
        className="p-4 rounded shadow-sm"
        style={{
          maxWidth: "950px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          border: "1px solid #e5e5e5",
        }}
      >
        <h2 style={{ color: "#04353D" }}>Session Management</h2>
        <p className="text-secondary mb-4">
          Create, manage, and cancel your mentorship sessions.
        </p>

        {/* Create Session Form */}
        <div
          className="p-3 mb-4 rounded"
          style={{
            backgroundColor: "#f9fdfd",
            border: "1px solid #eee",
          }}
        >
          <h5 className="mb-3" style={{ color: "#04353D" }}>
            Create New Session
          </h5>

          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Enter session title (e.g. DSA Guidance)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <input
                type="datetime-local"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="col-md-2 d-grid">
              <button
                className="btn"
                style={{
                  backgroundColor: "#04353D",
                  color: "#fff",
                  borderRadius: "8px",
                  fontWeight: 500,
                }}
                onClick={handleCreate}
                disabled={!title.trim() || !date}
              >
                Create
              </button>
            </div>
          </div>
        </div>

        {/* Sessions List */}
        <div>
          <h5 className="mb-3" style={{ color: "#04353D" }}>
            Upcoming Sessions
          </h5>

          {sessions.length === 0 ? (
            <div
              className="text-muted p-3 text-center rounded"
              style={{
                backgroundColor: "#fafafa",
                border: "1px solid #eee",
              }}
            >
              No sessions scheduled yet.
            </div>
          ) : (
            <ul className="list-group">
              {sessions.map((s, i) => (
                <li
                  key={i}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <div
                      className="fw-bold"
                      style={{ color: "#04353D" }}
                    >
                      {s.title}
                    </div>
                    {s.date && (
                      <small className="text-muted">
                        {new Date(s.date).toLocaleString()}
                      </small>
                    )}
                  </div>

                  <button
                    className="btn btn-sm"
                    style={{
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      borderRadius: "6px",
                    }}
                    onClick={() => onCancel && onCancel(s)}
                  >
                    Cancel
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionManagement;
