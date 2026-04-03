import React, { useState, useEffect, useMemo } from "react";
import { Search } from "lucide-react";
import { sendMentorRequest } from "../../services/requestsService";

const MentorSearchPanel = () => {
  const [mentorsData, setMentorsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [pendingRequests, setPendingRequests] = useState(new Set());
  const [loadingRequestId, setLoadingRequestId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/mentors", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });

        if (!res.ok) {
          setMentorsData([]);
          return;
        }

        const data = await res.json();

        // ✅ Sanitize backend data properly
        const mapped = (data || []).map((m) => ({
          id: m?._id,
          // Combine first + last name from your DB
          name: `${m?.firstName || ""} ${m?.lastName || ""}`.trim(),

          // If you don’t have domain field in DB, keep fallback
          domain: m?.domain?.trim() || "General",

          // Your DB uses yearsOfExperience
          experience: m?.yearsOfExperience
            ? `${m.yearsOfExperience} years`
            : "N/A",

          // Convert expertise STRING → ARRAY (very important)
          expertise:
            typeof m?.expertise === "string"
              ? m.expertise.split(",").map((e) => e.trim())
              : Array.isArray(m?.expertise)
              ? m.expertise
              : [],
        }));

        setMentorsData(mapped);
      } catch (err) {
        console.error("Error fetching mentors:", err);
        setMentorsData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMentors();
  }, []);

  // ✅ Optimized Filtering with useMemo
  const filteredMentors = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return mentorsData.filter((mentor) => {
      const name = mentor.name.toLowerCase();
      const domain = mentor.domain;
      const expertise = mentor.expertise;

      const matchesDomain =
        selectedDomain === "All" || domain === selectedDomain;

      const matchesSearch =
        name.includes(search) ||
        expertise.some((exp) =>
          (exp || "").toLowerCase().includes(search)
        );

      return matchesDomain && matchesSearch;
    });
  }, [mentorsData, searchTerm, selectedDomain]);

  /**
   * Handle connect button click
   */
  const handleConnect = async (mentorId) => {
    try {
      setLoadingRequestId(mentorId);

      const result = await sendMentorRequest(mentorId);

      if (result.success) {
        // Update pending requests set
        setPendingRequests((prev) => new Set(prev).add(mentorId));

        // Show success toast
        setToastMessage("✓ Connection request sent successfully!");
        setTimeout(() => setToastMessage(""), 3000);
      } else {
        // Show error toast
        setToastMessage(`✗ ${result.message}`);
        setTimeout(() => setToastMessage(""), 3000);
        console.error("Failed to send request:", result.error);
      }
    } catch (error) {
      console.error("Error sending request:", error);
      setToastMessage("✗ Something went wrong");
      setTimeout(() => setToastMessage(""), 3000);
    } finally {
      setLoadingRequestId(null);
    }
  };

  return (
    <div className="container-fluid px-4 py-5 bg-[#E3E6E9] min-vh-100">
      <h2 className="fw-bold text-[#04353D] mb-4">Find Your Mentor</h2>

      {/* Toast Message */}
      {toastMessage && (
        <div
          className="alert alert-info alert-dismissible fade show mb-4"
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

      {/* Search + Domain Filter */}
      <div className="row g-3 align-items-center mb-4">
        <div className="col-md-6">
          <div
            className="d-flex align-items-center px-3 py-2 rounded-pill"
            style={{ backgroundColor: "#F0F3F5" }}
          >
            <Search size={20} color="#04353D" className="me-2" />
            <input
              type="text"
              className="form-control border-0 bg-transparent"
              placeholder="Search mentors or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ color: "#04353D", fontWeight: "500" }}
            />
          </div>
        </div>

        <div className="col-md-4">
          <select
            className="form-select rounded-pill"
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            style={{
              backgroundColor: "#F0F3F5",
              color: "#04353D",
              fontWeight: "500",
              border: "none",
              padding: "0.5rem 1rem",
            }}
          >
            <option value="All">All Domains</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Cybersecurity">Cybersecurity</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-5 text-muted">
          <h5>Loading mentors...</h5>
        </div>
      ) : (
        <div className="row g-4">
          {filteredMentors.length > 0 ? (
            filteredMentors.map((mentor) => (
              <div key={mentor.id} className="col-md-4 col-sm-6">
                <div className="card h-100 border-0 shadow-sm mentor-card rounded-4 bg-white">
                  <div className="card-body">
                    <h5 className="fw-bold text-[#04353D]">
                      {mentor.name || "Unnamed Mentor"}
                    </h5>

                    <p className="text-muted mb-1">
                      <strong>Domain:</strong> {mentor.domain || "N/A"}
                    </p>

                    <p className="text-muted mb-1">
                      <strong>Experience:</strong> {mentor.experience || "N/A"}
                    </p>

                    <p className="text-muted mb-2">
                      <strong>Expertise:</strong>{" "}
                      {mentor.expertise.length > 0
                        ? mentor.expertise.join(", ")
                        : "N/A"}
                    </p>

                    <button
                      className="btn w-100 mt-2 rounded-pill fw-semibold"
                      style={{
                        backgroundColor: pendingRequests.has(mentor.id)
                          ? "#B0B0B0"
                          : "#5AC5C8",
                        color: "#04353D",
                      }}
                      onClick={() => handleConnect(mentor.id)}
                      disabled={
                        pendingRequests.has(mentor.id) ||
                        loadingRequestId === mentor.id
                      }
                    >
                      {loadingRequestId === mentor.id ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Sending...
                        </>
                      ) : pendingRequests.has(mentor.id) ? (
                        "✓ Request Sent"
                      ) : (
                        "Connect"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-muted py-4">
              <em>No mentors found matching your search.</em>
            </div>
          )}
        </div>
      )}

      {/* Hover Animation */}
      <style>{`
        .mentor-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .mentor-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default MentorSearchPanel;