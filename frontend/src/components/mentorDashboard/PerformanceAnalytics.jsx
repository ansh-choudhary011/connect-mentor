import React, { useEffect, useState } from "react";
import axios from "axios";

const PerformanceAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    sessions: 0,
    rating: 0,
    students: 0,
    messages: 0,
    completionRate: 0,
  });

  const [loading, setLoading] = useState(true);

  // 🔹 Fetch analytics from backend
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("/api/mentors/analytics", {
          withCredentials: true,
        });

        setAnalytics(res.data);
      } catch (error) {
        console.error("Analytics fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="text-center p-4">
        <div className="spinner-border text-primary" />
        <p className="mt-2">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="container mt-3">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Performance Analytics</h2>
        <p className="text-muted">
          Overview of your mentoring performance and engagement.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        {/* Sessions */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <p className="text-muted small mb-1">
                Sessions (Last 30 Days)
              </p>
              <h4 className="fw-bold mb-0">
                {analytics.sessions || 0}
              </h4>
            </div>
          </div>
        </div>

        {/* Average Rating */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <p className="text-muted small mb-1">
                Average Rating
              </p>
              <h4 className="fw-bold mb-0">
                {analytics.rating
                  ? `${analytics.rating.toFixed(1)} / 5`
                  : "N/A"}
              </h4>
            </div>
          </div>
        </div>

        {/* Total Students */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <p className="text-muted small mb-1">
                Total Students Mentored
              </p>
              <h4 className="fw-bold mb-0">
                {analytics.students || 0}
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="row g-3">
        {/* Messages Sent */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <p className="text-muted small mb-1">
                Messages Sent (Engagement)
              </p>
              <h5 className="fw-semibold mb-0">
                {analytics.messages || 0}
              </h5>
            </div>
          </div>
        </div>

        {/* Completion Rate */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <p className="text-muted small mb-1">
                Session Completion Rate
              </p>
              <h5 className="fw-semibold mb-0">
                {analytics.completionRate || 0}%
              </h5>
            </div>
          </div>
        </div>
      </div>

      {/* Future Chart Placeholder (for charts.js or recharts) */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">
          <h5 className="fw-semibold mb-2">
            Activity Trend (Coming Soon)
          </h5>
          <p className="text-muted mb-0">
            Charts for sessions, ratings, and student engagement
            will appear here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalytics;
