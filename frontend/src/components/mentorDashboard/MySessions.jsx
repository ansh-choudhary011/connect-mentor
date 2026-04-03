import React, { useState, useMemo } from 'react';

const statusColor = {
  pending: "warning",
  scheduled: "secondary",
  ongoing: "success",
  completed: "dark",
};

const MySessions = ({ sessions = [], onAccept, onReject, onReschedule, onJoin }) => {
  const [view, setView] = useState("list");

  const sessionsByDate = useMemo(() => {
    const map = {};
    sessions.forEach((s) => {
      const d = new Date(s.time).toDateString();
      if (!map[d]) map[d] = [];
      map[d].push(s);
    });

    return Object.keys(map)
      .sort((a, b) => new Date(a) - new Date(b))
      .map((date) => ({ date, items: map[date] }));
  }, [sessions]);

  const getStatusBadge = (status) => {
    const color = statusColor[status] || "secondary";
    return (
      <span className={`badge bg-${color} text-uppercase`} style={{ fontSize: "0.7rem" }}>
        {status}
      </span>
    );
  };

  return (
    <div className="w-100">

      {/* HEADER */}
      <div className="mb-3">
        <h4 className="fw-bold" style={{ color: "#04353D" }}>
          My Sessions
        </h4>
        <p className="text-muted mb-2">
          Manage your scheduled, ongoing, and completed mentorship sessions.
        </p>
      </div>

      {/* VIEW TOGGLE */}
      <div className="d-flex gap-2 mb-3">
        <button
          className={`btn ${view === "list" ? "btn-info text-white" : "btn-outline-info"}`}
          onClick={() => setView("list")}
        >
          List View
        </button>
        <button
          className={`btn ${view === "calendar" ? "btn-info text-white" : "btn-outline-info"}`}
          onClick={() => setView("calendar")}
        >
          Calendar View
        </button>
      </div>

      {/* EMPTY STATE */}
      {sessions.length === 0 && (
        <div className="text-center py-5 bg-white border rounded shadow-sm">
          <h6 className="text-muted">No sessions scheduled yet</h6>
          <p className="text-muted small">
            Accepted student requests will appear here.
          </p>
        </div>
      )}

      {/* ================= LIST VIEW ================= */}
      {view === "list" && sessions.map((s) => (
        <div
          key={s.id}
          className="mb-3 p-3 bg-white border rounded shadow-sm"
          style={{ borderLeft: "5px solid #5AC5C8" }}
        >
          <div className="d-flex justify-content-between align-items-start flex-wrap">

            {/* LEFT INFO */}
            <div>
              <h6 className="fw-bold mb-1">{s.topic}</h6>
              <div className="text-muted small">
                👨‍🎓 {s.student} • {new Date(s.time).toLocaleString()}
              </div>
              <div className="mt-2">
                {getStatusBadge(s.status)}
              </div>
            </div>

            {/* RIGHT INFO */}
            <div className="text-end">
              <div className="small">
                <strong>Feedback:</strong>{" "}
                {s.feedbackProvided ? (
                  <span className="text-success">Provided</span>
                ) : (
                  <span className="text-warning">Pending</span>
                )}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="d-flex gap-2 mt-3 flex-wrap">
            {s.status === "pending" && (
              <>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => onAccept?.(s)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => onReject?.(s)}
                >
                  Reject
                </button>
              </>
            )}

            {s.status === "scheduled" && (
              <button
                className="btn btn-outline-dark btn-sm"
                onClick={() => onReschedule?.(s)}
              >
                Reschedule
              </button>
            )}

            {(s.status === "ongoing" || s.isLive) && (
              <button
                className="btn btn-info text-white btn-sm"
                onClick={() => onJoin?.(s)}
              >
                Join Live Session
              </button>
            )}
          </div>
        </div>
      ))}

      {/* ================= CALENDAR VIEW ================= */}
      {view === "calendar" && sessionsByDate.map((group) => (
        <div key={group.date} className="mb-4">
          <h6 className="fw-bold mb-2" style={{ color: "#04353D" }}>
            {group.date}
          </h6>

          <div className="row g-3">
            {group.items.map((s) => (
              <div className="col-12 col-md-6 col-lg-4" key={s.id}>
                <div
                  className="p-3 bg-white border rounded shadow-sm h-100"
                  style={{ borderTop: "4px solid #5AC5C8" }}
                >
                  <h6 className="fw-bold mb-1">{s.topic}</h6>
                  <div className="text-muted small">👨‍🎓 {s.student}</div>
                  <div className="text-muted small mt-1">
                    ⏰ {new Date(s.time).toLocaleTimeString()}
                  </div>

                  <div className="mt-2">
                    {getStatusBadge(s.status)}
                  </div>

                  <div className="mt-3 d-flex gap-2 flex-wrap">
                    {s.status === "pending" && (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => onAccept?.(s)}
                        >
                          Accept
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => onReject?.(s)}
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {(s.status === "ongoing" || s.isLive) && (
                      <button
                        className="btn btn-info text-white btn-sm"
                        onClick={() => onJoin?.(s)}
                      >
                        Join
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MySessions;
