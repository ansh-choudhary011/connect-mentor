import React from "react";

const OverviewPanel = ({ stats = {}, onAcceptRequest, onViewProjects, onGoLive }) => {
  const {
    sessionsCompleted = 0,
    activeStudents = 0,
    earnings = 0,
    rating = "N/A",
    pendingRequests = 0,
  } = stats;

  return (
    <div className="container-fluid px-3">
      
      {/* Title */}
      <h5 className="fw-bold mb-3">Mentor Overview</h5>

      {/* Summary Cards */}
      <div className="row g-3 mb-3">
        
        <div className="col-12 col-md-6 col-lg-3">
          <div className="p-3 rounded-4 bg-white shadow-sm">
            <div className="text-muted small">Sessions Completed</div>
            <div className="fw-bold fs-4 mt-1">{sessionsCompleted}</div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="p-3 rounded-4 bg-white shadow-sm">
            <div className="text-muted small">Active Students</div>
            <div className="fw-bold fs-4 mt-1">{activeStudents}</div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="p-3 rounded-4 bg-white shadow-sm">
            <div className="text-muted small">Total Earnings</div>
            <div className="fw-bold fs-4 mt-1 text-success">{earnings}</div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="p-3 rounded-4 bg-white shadow-sm">
            <div className="text-muted small">Average Rating</div>
            <div className="fw-bold fs-4 mt-1">⭐ {rating}</div>
          </div>
        </div>
      </div>

      {/* Pending Requests */}
      <div className="p-3 rounded-4 bg-white shadow-sm mb-3">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
          <div className="mb-2 mb-md-0">
            <div className="text-muted small">Pending Requests</div>
            <div className="fw-semibold text-danger">
              {pendingRequests} Pending
            </div>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <button className="btn btn-info text-white" onClick={onAcceptRequest}>
              Accept Requests
            </button>
            <button className="btn btn-outline-dark" onClick={onViewProjects}>
              View Projects
            </button>
            <button className="btn btn-success" onClick={onGoLive}>
              Go Live Session
            </button>
          </div>
        </div>
      </div>

      <div className="alert alert-light border small shadow-sm">
        Manage student requests, conduct live mentoring sessions, and track your performance here.
      </div>
    </div>
  );
};

export default OverviewPanel;
