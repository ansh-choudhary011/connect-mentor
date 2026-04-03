import React, { useState } from 'react';

// StudentQueries Component (Bootstrap Version)
const StudentQueries = ({
  queries = [],
  onReply,
  onSchedule,
  onResolve,
  onToggleReview,
}) => {
  const [replyingId, setReplyingId] = useState(null);
  const [message, setMessage] = useState('');
  const [viewMessageId, setViewMessageId] = useState(null);

  const startReply = (q) => {
    setReplyingId(q.id);
    setMessage('');
  };

  const cancelReply = () => {
    setReplyingId(null);
    setMessage('');
  };

  const sendReply = (q) => {
    if (onReply) onReply(q, message);
    setReplyingId(null);
    setMessage('');
  };

  return (
    <div className="container py-3">
      <h2 className="fw-bold mb-2">Student Queries</h2>
      <p className="text-secondary">View and respond to doubts or project-related questions.</p>

      {queries.length === 0 && (
        <div className="text-muted">No new queries.</div>
      )}

      <ul className="list-unstyled mt-3">
        {queries.map((q) => (
          <li
            key={q.id}
            className="border rounded p-3 mb-3 shadow-sm bg-white"
          >
            <div className="d-flex justify-content-between gap-3">
              {/* LEFT SIDE */}
              <div className="flex-grow-1">
                <div className="fw-bold fs-5">
                  {q.projectName}
                  <span className="text-muted fs-6 ms-2">• {q.urgency}</span>
                </div>

                <div className="text-dark mt-2">{q.description}</div>
              </div>

              {/* RIGHT SIDE */}
              <div style={{ width: 260 }} className="text-end">

                {/* Reply Box */}
                <div className="mb-2">
                  {replyingId === q.id ? (
                    <>
                      <textarea
                        className="form-control mb-2"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Write a reply to ${q.projectName}...`}
                        style={{ minHeight: 80 }}
                      />

                      <div>
                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() => sendReply(q)}
                        >
                          Send Reply
                        </button>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={cancelReply}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => startReply(q)}
                      >
                        Reply
                      </button>

                      <button
                        className="btn btn-outline-secondary btn-sm me-2"
                        onClick={() => onSchedule && onSchedule(q)}
                      >
                        Schedule
                      </button>
                    </>
                  )}
                </div>

                {/* Mark Resolved */}
                <div className="mb-2">
                  <button
                    className="btn btn-outline-danger btn-sm me-2"
                    onClick={() => onResolve && onResolve(q)}
                  >
                    Mark Resolved
                  </button>
                </div>

                {/* Answered Toggle */}
                <div className="mt-2">
                  <label className="form-check-label small">
                    <input
                      type="checkbox"
                      className="form-check-input me-1"
                      checked={q.status === 'answered'}
                      onChange={() => onToggleReview && onToggleReview(q)}
                    />
                    Answered
                  </label>

                  <div className="text-muted small mt-1">
                    Status: {q.status}
                  </div>

                  {/* View Message */}
                  {q.lastReply && (
                    <div className="mt-2">
                      <span className="text-success small me-2">
                        Message sent
                      </span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          setViewMessageId(
                            viewMessageId === q.id ? null : q.id
                          )
                        }
                      >
                        {viewMessageId === q.id ? 'Hide' : 'View'}
                      </button>
                    </div>
                  )}

                  {/* Display Last Message */}
                  {q.lastReply && viewMessageId === q.id && (
                    <div className="mt-2 p-2 bg-light border rounded small">
                      <div>{q.lastReply.message}</div>
                      <div className="text-muted mt-1" style={{ fontSize: 11 }}>
                        Sent: {new Date(q.lastReply.date).toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentQueries;
