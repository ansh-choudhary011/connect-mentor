import React, { useState } from "react";
import { MessageCircle, Eye, Reply, Clock } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";

const ActivityFeed = ({ interactions = [], onView, onReply }) => {
  const [replyingId, setReplyingId] = useState(null);
  const [message, setMessage] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const handleToggleView = (item) => {
    if (onView && expandedId !== item.id) onView(item);
    setExpandedId(expandedId === item.id ? null : item.id);
  };

  const handleStartReply = (item) => {
    setReplyingId(item.id);
    setMessage("");
  };

  const handleCancelReply = () => {
    setReplyingId(null);
    setMessage("");
  };

  const handleSendReply = (item) => {
    if (!message.trim()) return;
    onReply && onReply(item, message.trim());
    handleCancelReply();
  };

  return (
    <div className="container mt-3">
      {/* 🔹 Header */}
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: "#04353D" }}>
          Activity Feed
        </h2>
        <p className="text-muted mb-0">
          Track recent student interactions, queries, and engagement.
        </p>
      </div>

      {/* 🔹 Empty State */}
      {interactions.length === 0 ? (
        <div className="card shadow-sm border-0 text-center p-4">
          <MessageCircle size={36} className="text-muted mb-2" />
          <h5 className="fw-semibold" style={{ color: "#04353D" }}>
            No Recent Activity
          </h5>
          <p className="text-muted mb-0">
            Student interactions, chat activity, and requests will appear here.
          </p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {interactions.map((item) => (
            <div
              key={item.id}
              className="card shadow-sm border-0"
              style={{ borderLeft: "4px solid #5AC5C8" }}
            >
              <div className="card-body">
                {/* 🔹 Top Section */}
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5
                      className="fw-bold mb-1"
                      style={{ color: "#04353D" }}
                    >
                      {item.title}
                    </h5>
                    <p className="text-muted small mb-2">
                      {item.detail}
                    </p>

                    {/* Status Badge */}
                    <span
                      className={`badge ${
                        item.status === "resolved"
                          ? "bg-success"
                          : item.status === "replied"
                          ? "bg-info"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {item.status || "pending"}
                    </span>
                  </div>

                  {/* Date + Actions */}
                  <div className="text-end">
                    <div className="text-muted small d-flex align-items-center justify-content-end gap-1">
                      <Clock size={14} />
                      {new Date(item.date).toLocaleString()}
                    </div>

                    <div className="mt-2 d-flex gap-2 justify-content-end">
                      <button
                        className="btn btn-outline-info btn-sm d-flex align-items-center gap-1"
                        onClick={() => handleToggleView(item)}
                      >
                        <Eye size={14} />
                        {expandedId === item.id ? "Hide" : "View"}
                      </button>

                      {replyingId === item.id ? (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={handleCancelReply}
                        >
                          Cancel
                        </button>
                      ) : (
                        <button
                          className="btn btn-dark btn-sm d-flex align-items-center gap-1"
                          style={{
                            backgroundColor: "#04353D",
                            borderColor: "#04353D",
                          }}
                          onClick={() => handleStartReply(item)}
                        >
                          <Reply size={14} />
                          Reply
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 🔹 Expanded Detail */}
                {expandedId === item.id && (
                  <div className="mt-3 p-3 rounded bg-light border">
                    <div className="fw-semibold mb-1">
                      Full Interaction Detail
                    </div>
                    <div className="text-dark small">{item.detail}</div>
                  </div>
                )}

                {/* 🔹 Reply Box */}
                {replyingId === item.id && (
                  <div className="mt-3">
                    <textarea
                      className="form-control mb-2"
                      rows="3"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Reply to: ${item.title}`}
                    />
                    <div className="text-end">
                      <button
                        className="btn btn-info btn-sm me-2 text-white"
                        style={{
                          backgroundColor: "#5AC5C8",
                          borderColor: "#5AC5C8",
                        }}
                        onClick={() => handleSendReply(item)}
                      >
                        Send Reply
                      </button>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={handleCancelReply}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* 🔹 Last Reply Section */}
                {item.lastReply && (
                  <div className="mt-3 p-3 border rounded bg-white">
                    <div className="small text-dark">
                      {item.lastReply.message}
                    </div>
                    <div className="text-muted small mt-1">
                      Replied on:{" "}
                      {new Date(item.lastReply.date).toLocaleString()}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;
