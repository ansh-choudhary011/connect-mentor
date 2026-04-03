import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Projects / Mentorship Topics (Final Production Version)
const ProjectsTopics = ({
  topics = [],
  onAdd,
  onEdit,
  onRemove,
  onUploadExample,
  onSetAvailability,
}) => {
  const [localTopics, setLocalTopics] = useState([]);
  const [newTopic, setNewTopic] = useState("");

  // Sync props → local state (IMPORTANT for dashboard data flow)
  useEffect(() => {
    setLocalTopics(topics);
  }, [topics]);

  const handleAdd = () => {
    const name = newTopic.trim();
    if (!name) return;

    // Prevent duplicate topics
    const exists = localTopics.some(
      (t) => t.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      alert("Topic already exists");
      return;
    }

    const topic = {
      id: `t_${Date.now()}`,
      name,
      availability: "Anytime",
      examples: [],
    };

    const updated = [topic, ...localTopics];
    setLocalTopics(updated);
    setNewTopic("");

    if (onAdd) onAdd(topic);
  };

  const handleRemove = (id) => {
    const updated = localTopics.filter((t) => t.id !== id);
    setLocalTopics(updated);

    if (onRemove) onRemove(id);
  };

  const handleUploadExample = (id) => {
    const title = prompt("Enter example project title:");
    if (!title || !title.trim()) return;

    const url = prompt("Enter example project URL:");
    if (!url || !url.trim()) return;

    const example = { title: title.trim(), url: url.trim() };

    const updated = localTopics.map((t) =>
      t.id === id
        ? { ...t, examples: [...(t.examples || []), example] }
        : t
    );

    setLocalTopics(updated);

    if (onUploadExample) onUploadExample(id, example);
  };

  const handleSetAvailability = (id) => {
    const avail = prompt(
      "Set availability (e.g., Weekdays 6–9 PM)",
      "Anytime"
    );

    if (avail === null) return;

    const updated = localTopics.map((t) =>
      t.id === id ? { ...t, availability: avail.trim() || "Anytime" } : t
    );

    setLocalTopics(updated);

    if (onSetAvailability) onSetAvailability(id, avail);
  };

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold text-dark">Projects & Mentorship Topics</h2>
        <p className="text-secondary mb-0">
          Manage the domains and project areas you mentor students in.
        </p>
      </div>

      {/* Add Topic */}
      <div className="card shadow-sm mb-4" style={{ maxWidth: 650 }}>
        <div className="card-body">
          <label className="form-label fw-semibold">
            Add New Topic / Domain
          </label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="e.g., React, DSA, MERN Stack, System Design"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            />
            <button className="btn btn-primary" onClick={handleAdd}>
              Add Topic
            </button>
          </div>
        </div>
      </div>

      {/* Topics List */}
      {localTopics.length === 0 ? (
        <div className="text-center text-muted py-4 border rounded bg-light">
          No topics added yet. Start by adding your mentorship domains.
        </div>
      ) : (
        localTopics.map((topic) => (
          <div
            key={topic.id}
            className="card mb-3 shadow-sm border-0"
          >
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                {/* Topic Info */}
                <div>
                  <h5 className="fw-bold mb-1">{topic.name}</h5>
                  <div className="text-muted small">
                    Availability: {topic.availability || "Anytime"}
                  </div>
                </div>

                {/* Actions */}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => handleUploadExample(topic.id)}
                  >
                    Upload Example
                  </button>

                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handleSetAvailability(topic.id)}
                  >
                    Set Availability
                  </button>

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleRemove(topic.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Example Projects */}
              {topic.examples && topic.examples.length > 0 && (
                <div className="mt-3">
                  <div className="fw-semibold mb-2 text-dark">
                    Example Projects:
                  </div>
                  <ul className="ps-3 mb-0">
                    {topic.examples.map((ex, index) => (
                      <li key={index} className="mb-1">
                        <a
                          href={ex.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-decoration-none"
                        >
                          {ex.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProjectsTopics;
