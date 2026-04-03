import React, { useState, useEffect } from "react";
import { getMentorRequests, acceptMentorRequest, rejectMentorRequest } from "../../services/requestsService";
import { MessageCircle, Check, X } from "lucide-react";

const MentorRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // Fetch requests on component mount
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const result = await getMentorRequests();

      if (result.success) {
        setRequests(result.data);
      } else {
        console.error("Failed to fetch requests:", result.error);
        setRequests([]);
      }
    } catch (error) {
      console.error("Error fetching requests:", error);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleAccept = async (requestId, studentName) => {
    try {
      setProcessingId(requestId);

      const result = await acceptMentorRequest(requestId);

      if (result.success) {
        // Remove from requests list
        setRequests((prev) => prev.filter((r) => r.id !== requestId));
        showToast(`✓ Accepted request from ${studentName}`, "success");
      } else {
        showToast(`✗ Failed to accept request: ${result.message}`, "error");
        console.error("Failed to accept request:", result.error);
      }
    } catch (error) {
      console.error("Error accepting request:", error);
      showToast("✗ Something went wrong", "error");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (requestId, studentName) => {
    try {
      setProcessingId(requestId);

      const result = await rejectMentorRequest(requestId);

      if (result.success) {
        // Remove from requests list
        setRequests((prev) => prev.filter((r) => r.id !== requestId));
        showToast(`✓ Rejected request from ${studentName}`, "success");
      } else {
        showToast(`✗ Failed to reject request: ${result.message}`, "error");
        console.error("Failed to reject request:", result.error);
      }
    } catch (error) {
      console.error("Error rejecting request:", error);
      showToast("✗ Something went wrong", "error");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="mentor-requests-panel">
      {/* Toast Message */}
      {toastMessage && (
        <div
          className="alert alert-dismissible fade show mb-4"
          role="alert"
          style={{
            backgroundColor:
              toastType === "success" ? "#d4edda" : "#f8d7da",
            color: toastType === "success" ? "#155724" : "#721c24",
            border:
              toastType === "success"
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

      <div className="mb-4">
        <h3 className="fw-bold text-[#04353D] mb-2">Incoming Requests</h3>
        <p className="text-muted">
          {requests.length} {requests.length === 1 ? "pending request" : "pending requests"}
        </p>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading requests...</p>
        </div>
      ) : requests.length === 0 ? (
        <div
          className="alert alert-info text-center py-5"
          style={{
            backgroundColor: "#d1ecf1",
            color: "#0c5460",
            border: "1px solid #bee5eb",
          }}
        >
          <MessageCircle size={40} className="mx-auto mb-3" style={{ opacity: 0.5 }} />
          <p className="mb-0">No pending requests yet. Check back later!</p>
        </div>
      ) : (
        <div className="row g-3">
          {requests.map((request) => (
            <div key={request.id} className="col-md-6">
              <div
                className="card border-0 shadow-sm rounded-3"
                style={{
                  backgroundColor: "#fafafa",
                  borderLeft: "4px solid #5AC5C8",
                }}
              >
                <div className="card-body">
                  {/* Student Name */}
                  <h5 className="fw-bold mb-2 text-[#04353D]">
                    {request.studentName || "Unknown Student"}
                  </h5>

                  {/* Request Info */}
                  <div className="small text-muted mb-3">
                    <p className="mb-1">
                      <strong>Email:</strong> {request.studentEmail || "N/A"}
                    </p>
                    {request.domain && (
                      <p className="mb-1">
                        <strong>Domain:</strong> {request.domain}
                      </p>
                    )}
                    <p className="mb-0">
                      <strong>Requested Date:</strong>{" "}
                      {new Date(request.createdAt).toLocaleDateString()} at{" "}
                      {new Date(request.createdAt).toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-sm fw-semibold flex-grow-1"
                      style={{
                        backgroundColor: "#5AC5C8",
                        color: "#04353D",
                        border: "none",
                      }}
                      onClick={() => handleAccept(request.id, request.studentName)}
                      disabled={processingId === request.id}
                    >
                      {processingId === request.id ? (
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
                      onClick={() => handleReject(request.id, request.studentName)}
                      disabled={processingId === request.id}
                    >
                      {processingId === request.id ? (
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

export default MentorRequests;
