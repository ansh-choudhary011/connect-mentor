import React from "react";
import { BookOpen, ExternalLink, Wrench } from "lucide-react";

const MentorshipTools = ({ resources = [], onAddResource }) => {
  return (
    <div className="container mt-3">
      {/* 🔹 Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center">
          <Wrench size={26} className="me-2 text-info" />
          <div>
            <h2 className="fw-bold mb-0" style={{ color: "#04353D" }}>
              Mentorship Tools
            </h2>
            <p className="text-muted mb-0">
              Resources, templates, and quick links for your sessions
            </p>
          </div>
        </div>

        {/* Add Resource Button */}
        <button
          className="btn btn-info text-white btn-sm"
          onClick={onAddResource}
        >
          + Add Resource
        </button>
      </div>

      {/* 🔹 Empty State */}
      {resources.length === 0 ? (
        <div className="card shadow-sm border-0 text-center p-4">
          <BookOpen size={40} className="mx-auto text-muted mb-2" />
          <h5 className="fw-semibold" style={{ color: "#04353D" }}>
            No Mentorship Resources Added
          </h5>
          <p className="text-muted mb-3">
            Add useful links, templates, or study material for students.
          </p>
          <button
            className="btn btn-outline-info btn-sm"
            onClick={onAddResource}
          >
            Add First Resource
          </button>
        </div>
      ) : (
        /* 🔹 Resource Cards Grid */
        <div className="row g-3">
          {resources.map((r, i) => (
            <div key={i} className="col-md-6 col-lg-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center mb-2">
                      <BookOpen size={18} className="me-2 text-info" />
                      <h6
                        className="fw-semibold mb-0"
                        style={{ color: "#04353D" }}
                      >
                        {r.title || "Untitled Resource"}
                      </h6>
                    </div>

                    <p className="text-muted small mb-3">
                      {r.description || "Helpful material for mentorship sessions."}
                    </p>
                  </div>

                  {/* 🔹 Action Buttons */}
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="badge bg-light text-dark">
                      {r.type || "General"}
                    </span>

                    <a
                      href={r.url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-dark d-flex align-items-center gap-1"
                    >
                      Open
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🔹 Quick Tool Suggestions (Static Helper Section) */}
      <div className="alert alert-light border mt-4 shadow-sm small">
        Suggested tools: Google Docs templates, coding sheets, project guidelines,
        roadmap PDFs, or session notes for students.
      </div>
    </div>
  );
};

export default MentorshipTools;
