import React, { useState, useEffect } from "react";
import { getMentorRequests, acceptMentorRequest, rejectMentorRequest } from "../../services/requestsService";
import { MessageCircle, Check, X } from "lucide-react";

const StudentInteraction = ({ requests = null, onAccept, onMessage }) => {
  const [localRequests, setLocalRequests] = useState(requests || []);
  const [loading, setLoading] = useState(requests === null);
  const [processingId, setProcessingId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  // Fetch requests if not provided as props
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const result = await getMentorRequests();

      if (result.success) {
        setLocalRequests(result.data);
      } else {
        setLocalRequests([]);
      }
    } catch (error) {
      console.error("Error fetching requests:", error);
      setLocalRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleAccept = async (request) => {
    try {
      setProcessingId(request.id);

      const result = await acceptMentorRequest(request.id);

      if (result.success) {
        // Remove from list
        setLocalRequests((prev) => prev.filter((r) => r.id !== request.id));
        showToast(`✓ Accepted request from ${request.studentName}`);

        // Call parent handler if provided
        if (onAccept) {
          onAccept(request);
        }
      } else {
        showToast(`✗ Failed to accept: ${result.message}`);
      }
    } catch (error) {
      console.error("Error accepting request:", error);
      showToast("✗ Something went wrong");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (request) => {
    try {
      setProcessingId(request.id);

      const result = await rejectMentorRequest(request.id);

      if (result.success) {
        // Remove from list
        setLocalRequests((prev) => prev.filter((r) => r.id !== request.id));
        showToast(`✓ Rejected request from ${request.studentName}`);
      } else {
        showToast(`✗ Failed to reject: ${result.message}`);
      }
    } catch (error) {
      console.error("Error rejecting request:", error);
      showToast("✗ Something went wrong");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="student-interaction-panel container py-3">
      {/* Toast */}
      {toastMessage && (
        <div
          className="alert alert-dismissible fade show mb-3"
          role="alert"
          style={{
            backgroundColor: toastMessage.includes("✓")
              ? "#d4edda"
              : "#f8d7da",
            color: toastMessage.includes("✓") ? "#155724" : "#721c24",
            border: toastMessage.includes("✓")
              ? "1px solid #c3e6cb"
              : "1px solid #f5c6cb",
          }}
        >
          {toastMessage}
          <button
            type="button"
            className="btn-close"
            onClick={() => setToastMessage("")}
          />
        </div>
      )}

      <h2 className="fw-bold mb-2 text-[#04353D]">Student Requests</h2>
      <p className="text-muted mb-4">
        View incoming mentorship requests and start connections.
      </p>

      {/* Loading */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading requests...</p>
        </div>
      ) : localRequests.length === 0 ? (
        <div
          className="alert alert-info text-center py-5"
          style={{
            backgroundColor: "#d1ecf1",
            color: "#0c5460",
            border: "1px solid #bee5eb",
          }}
        >
          <MessageCircle size={40} className="mx-auto mb-3" style={{ opacity: 0.5 }} />
          <p className="mb-0">No pending student requests yet.</p>
        </div>
      ) : (
        <div className="row g-3 mt-2">
          {localRequests.map((r) => (
            <div key={r.id} className="col-md-6">
              <div
                className="card shadow-sm border-0 h-100 rounded-3"
                style={{
                  backgroundColor: "#fafafa",
                  borderLeft: "4px solid #5AC5C8",
                }}
              >
                <div className="card-body">
                  <h5 className="fw-bold mb-2 text-[#04353D]">
                    {r.studentName || "Unknown Student"}
                  </h5>

                  <div className="text-muted small mb-3">
                    <p className="mb-1">
                      <strong>Email:</strong> {r.studentEmail || "N/A"}
                    </p>
                    {r.domain && (
                      <p className="mb-0">
                        <strong>Domain:</strong> {r.domain}
                      </p>
                    )}
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-sm fw-semibold flex-grow-1"
                      style={{
                        backgroundColor: "#5AC5C8",
                        color: "#04353D",
                        border: "none",
                      }}
                      onClick={() => handleAccept(r)}
                      disabled={processingId === r.id}
                    >
                      {processingId === r.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Check size={16} className="me-1" />
                          Accept
                        </>
                      )}
                    </button>

                    <button
                      className="btn btn-sm fw-semibold flex-grow-1"
                      style={{
                        backgroundColor: "#F0F3F5",
                        color: "#04353D",
                        border: "1px solid #ddd",
                      }}
                      onClick={() => handleReject(r)}
                      disabled={processingId === r.id}
                    >
                      {processingId === r.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <X size={16} className="me-1" />
                          Reject
                        </>
                      )}
                    </button>

                    {onMessage && (
                      <button
                        className="btn btn-sm fw-semibold"
                        style={{
                          backgroundColor: "transparent",
                          color: "#5AC5C8",
                          border: "1px solid #5AC5C8",
                        }}
                        onClick={() => onMessage(r)}
                      >
                        <MessageCircle size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentInteraction;
