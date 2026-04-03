import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../styles/signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
    firstName: "",
    lastName: "",
    domain: "",
    expertise: "",
    yearsOfExperience: "",
    interests: "",
    gradeLevel: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (!user) return;
    const role = user.role?.toLowerCase();
    if (role === "student") navigate("/student-dashboard");
    else if (role === "mentor") navigate("/mentor-dashboard");
    else if (role === "admin") navigate("/admin-dashboard");
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setError("");
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
      // Reset role-specific fields
      domain: "",
      expertise: "",
      yearsOfExperience: "",
      interests: "",
      gradeLevel: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      return setError("Email and Password are required");
    }

    try {
      setLoading(true);

      // Prepare payload for backend
      const payload = {
        email: formData.email,
        password: formData.password,
        role: formData.role,
        firstName: formData.firstName,
        lastName: formData.lastName,
        ...(formData.role === "mentor" && {
          domain: formData.domain,
          expertise: formData.expertise,
          yearsOfExperience: formData.yearsOfExperience,
        }),
        ...(formData.role === "student" && {
          interests: formData.interests,
          gradeLevel: formData.gradeLevel,
        }),
      };

      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Signup failed");
      }

      // Auto login after successful signup
       await login(formData.email, formData.password);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{
        background: "linear-gradient(135deg, #04353D 0%, #5AC5C8 100%)",
      }}
    >
      <div
        className="card p-4 shadow-lg border-0"
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "20px",
          backgroundColor: "#E3E6E9",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-3">
          <img
            src="/images/connectLogo.png"
            alt="Connect-Mentor"
            width="60"
            height="60"
            className="mb-2"
          />
          <h2 className="fw-bold" style={{ color: "#04353D" }}>
            Connect-Mentor
          </h2>
          <p className="text-muted mb-0">Create your account</p>
        </div>

        {/* Error */}
        {error && (
          <div
            className="alert alert-danger small py-2"
            style={{ borderRadius: "8px" }}
          >
            {error}
          </div>
        )}

        {/* Role Selection */}
        <div className="text-center mb-4">
          <p className="fw-semibold text-secondary mb-2">
            I want to join as:
          </p>
          <div className="d-flex justify-content-center gap-3">
            <button
              type="button"
              className={`btn ${
                formData.role === "student"
                  ? "text-white"
                  : "btn-outline-dark"
              } rounded-pill px-4`}
              style={{
                backgroundColor:
                  formData.role === "student" ? "#04353D" : "",
                borderColor: "#04353D",
              }}
              onClick={() => handleRoleChange("student")}
            >
              👨‍🎓 Student
            </button>

            <button
              type="button"
              className={`btn ${
                formData.role === "mentor"
                  ? "text-white"
                  : "btn-outline-dark"
              } rounded-pill px-4`}
              style={{
                backgroundColor:
                  formData.role === "mentor" ? "#04353D" : "",
                borderColor: "#04353D",
              }}
              onClick={() => handleRoleChange("mentor")}
            >
              👨‍🏫 Mentor
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">First Name</label>
              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Last Name</label>
              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter secure password"
              value={formData.password}
              onChange={handleInputChange}
              required
              minLength={6}
            />
          </div>

          {/* Mentor Fields */}
          {formData.role === "mentor" && (
            <>
              {/* DOMAIN DROPDOWN (NEW) */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Domain (Primary Field)
                </label>
                <select
                  name="domain"
                  className="form-select"
                  value={formData.domain}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Domain</option>
                  <option value="Artificial Intelligence">
                    Artificial Intelligence
                  </option>
                  <option value="Web Development">
                    Web Development
                  </option>
                  <option value="Data Science">
                    Data Science
                  </option>
                  <option value="Cybersecurity">
                    Cybersecurity
                  </option>
                  <option value="Blockchain">
                    Blockchain
                  </option>
                  <option value="Software Development">
                    Software Development
                  </option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Expertise Area
                </label>
                <input
                  type="text"
                  name="expertise"
                  className="form-control"
                  placeholder="e.g., Web Dev, AI, DSA"
                  value={formData.expertise}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Years of Experience
                </label>
                <input
                  type="number"
                  name="yearsOfExperience"
                  className="form-control"
                  min="0"
                  placeholder="e.g., 3"
                  value={formData.yearsOfExperience}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </>
          )}

          {/* Student Fields */}
          {formData.role === "student" && (
            <>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Areas of Interest
                </label>
                <input
                  type="text"
                  name="interests"
                  className="form-control"
                  placeholder="e.g., DSA, Web Dev"
                  value={formData.interests}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Education Level
                </label>
                <select
                  name="gradeLevel"
                  className="form-select"
                  value={formData.gradeLevel}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select level</option>
                  <option value="high_school">High School</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="graduate">Graduate</option>
                  <option value="self_learner">Self Learner</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            className="btn w-100 fw-semibold py-2 mt-2"
            disabled={loading}
            style={{
              borderRadius: "10px",
              backgroundColor: "#04353D",
              color: "white",
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="text-center mt-3">
            <small className="text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                style={{ color: "#04353D", fontWeight: "600" }}
              >
                Sign in
              </Link>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
