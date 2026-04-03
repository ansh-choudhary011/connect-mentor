import React, { useState, useEffect } from "react";
import { Upload, FileText, Trash2, ShieldCheck } from "lucide-react";

const ResourcesPanel = () => {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/resources", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) return setFiles([]);
        const data = await res.json();
        const mapped = data.map((f, idx) => ({ id: f._id || idx, name: f.name, date: f.date, secured: !!f.secured }));
        setFiles(mapped);
      } catch (err) {
        setFiles([]);
      }
    };
    fetchResources();
  }, []);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      // Basic optimistic UI + POST to backend
      const newFile = {
        id: files.length + 1,
        name: uploadedFile.name,
        date: new Date().toISOString().split("T")[0],
        secured: false,
      };
      setFiles((prev) => [...prev, newFile]);
      const upload = async () => {
        try {
          const token = localStorage.getItem("token");
          const res = await fetch("http://localhost:5000/api/resources", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({ name: uploadedFile.name, secured: false }),
          });
          if (!res.ok) return;
        } catch (err) {
          // noop
        }
      };
      upload();
    }
  };

  const handleDelete = (id) => {
    setFiles(files.filter((file) => file.id !== id));
  };

  return (
    <div className="container bg-white shadow-sm rounded-4 p-4 my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-black fw-bold mb-0">My Resources</h2>
        <label className="btn btn-success d-flex align-items-center gap-2 mb-0">
          <Upload size={18} /> Upload File
          <input
            type="file"
            className="d-none"
            onChange={handleFileUpload}
            accept=".pdf,.doc,.docx,.ppt,.xls,.xlsx"
          />
        </label>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>File Name</th>
              <th>Uploaded On</th>
              <th>Security</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.length > 0 ? (
              files.map((file, index) => (
                <tr key={file.id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold text-dark">
                    <FileText size={16} className="me-2 text-secondary" />
                    {file.name}
                  </td>
                  <td>{file.date}</td>
                  <td>
                    {file.secured ? (
                      <span className="badge bg-success">
                        <ShieldCheck size={14} className="me-1" />
                        Secured (NDA)
                      </span>
                    ) : (
                      <span className="badge bg-secondary">Unsecured</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(file.id)}>
                      <Trash2 size={16} className="me-1" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted py-3">
                  No files uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResourcesPanel;
