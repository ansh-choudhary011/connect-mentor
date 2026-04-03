import React, { useMemo, useState } from "react";

const renderStars = (rating = 0) => {
  const rounded = Math.round(rating);
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
};

const FeedbackRatings = ({ feedback = [], onReply }) => {
  const [replyingIndex, setReplyingIndex] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [viewReplyIndex, setViewReplyIndex] = useState(null);

  // Average + Stats (Backend Ready)
  const stats = useMemo(() => {
    if (!feedback.length) {
      return { avg: 0, count: 0, fiveStar: 0, fourStar: 0 };
    }

    const total = feedback.reduce((sum, f) => sum + (Number(f.rating) || 0), 0);
    const fiveStar = feedback.filter(f => Number(f.rating) === 5).length;
    const fourStar = feedback.filter(f => Number(f.rating) === 4).length;

    return {
      avg: total / feedback.length,
      count: feedback.length,
      fiveStar,
      fourStar
    };
  }, [feedback]);

  const topReviews = feedback
    .filter((f) => (Number(f.rating) || 0) >= 4)
    .slice(0, 3);

  return (
    <div className="w-100">

      {/* HEADER */}
      <div className="mb-4">
        <h4 className="fw-bold" style={{ color: "#04353D" }}>
          Feedback & Ratings
        </h4>
        <p className="text-muted mb-0">
          Monitor student feedback, ratings, and mentor performance.
        </p>
      </div>

      {/* ===== STATS CARDS ===== */}
      <div className="row g-3 mb-4">

        {/* Average Rating */}
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm h-100">
            <p className="text-muted small mb-1">Average Rating</p>
            <h3 className="mb-1" style={{ color: "#04353D" }}>
              {stats.avg.toFixed(1)} / 5
            </h3>
            <div className="small text-warning">
              {renderStars(stats.avg)} ({stats.count} reviews)
            </div>
          </div>
        </div>

        {/* Rating Breakdown */}
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm h-100">
            <p className="text-muted small mb-2">Rating Breakdown</p>
            <div className="small">⭐ 5 Star: {stats.fiveStar}</div>
            <div className="small">⭐ 4 Star: {stats.fourStar}</div>
            <div className="small">⭐ Others: {stats.count - stats.fiveStar - stats.fourStar}</div>
          </div>
        </div>

        {/* Top Reviews */}
        <div className="col-md-4">
          <div className="p-3 bg-white border rounded shadow-sm h-100">
            <p className="text-muted small mb-2">Top Reviews</p>

            {topReviews.length === 0 ? (
              <div className="text-muted small">No top reviews yet.</div>
            ) : (
              <div className="small">
                {topReviews.map((t, idx) => (
                  <div key={idx} className="mb-2">
                    <strong>{t.student}</strong> — {t.rating}/5
                    <div className="text-muted">{t.comment}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ===== ALL FEEDBACK TABLE ===== */}
      <h5 className="fw-bold mb-3" style={{ color: "#04353D" }}>
        All Feedback
      </h5>

      {feedback.length === 0 ? (
        <div className="text-center py-5 bg-white border rounded shadow-sm">
          <h6 className="text-muted">No feedback received yet</h6>
          <p className="text-muted small mb-0">
            Student reviews will appear here after completed sessions.
          </p>
        </div>
      ) : (
        <div className="table-responsive bg-white border rounded shadow-sm">
          <table className="table align-middle mb-0">
            <thead style={{ background: "#E3E6E9" }}>
              <tr>
                <th>Student</th>
                <th>Comment</th>
                <th>Rating</th>
                <th>Date</th>
                <th style={{ width: "200px" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {feedback.map((f, i) => (
                <tr key={i}>
                  <td className="fw-semibold">{f.student}</td>

                  <td>
                    {f.comment}
                    {f.lastReply && viewReplyIndex === i && (
                      <div className="mt-2 p-2 border rounded bg-light small">
                        <strong>Your Reply:</strong> {f.lastReply.message}
                        <div className="text-muted mt-1">
                          {new Date(f.lastReply.date).toLocaleString()}
                        </div>
                      </div>
                    )}
                  </td>

                  <td className="text-warning">
                    {renderStars(f.rating)} ({f.rating}/5)
                  </td>

                  <td>
                    {f.date
                      ? new Date(f.date).toLocaleDateString()
                      : "—"}
                  </td>

                  <td>
                    {replyingIndex === i ? (
                      <div>
                        <textarea
                          className="form-control mb-2"
                          rows="2"
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder={`Reply to ${f.student}...`}
                        />

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-info text-white btn-sm"
                            onClick={() => {
                              if (onReply) onReply(f, replyMessage);
                              setReplyingIndex(null);
                              setReplyMessage("");
                            }}
                          >
                            Send Reply
                          </button>

                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => {
                              setReplyingIndex(null);
                              setReplyMessage("");
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <button
                          className="btn btn-outline-info btn-sm me-2"
                          onClick={() => setReplyingIndex(i)}
                        >
                          Reply
                        </button>

                        {f.lastReply && (
                          <button
                            className="btn btn-outline-dark btn-sm"
                            onClick={() =>
                              setViewReplyIndex(
                                viewReplyIndex === i ? null : i
                              )
                            }
                          >
                            {viewReplyIndex === i ? "Hide Reply" : "View Reply"}
                          </button>
                        )}
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default FeedbackRatings;
