import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../styles/signup.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, user } = useAuth();

  // 🔁 Redirect after successful login
  useEffect(() => {
    if (!user || !user.role) return;

    const role = user.role.toLowerCase();

    if (role === "student") {
      navigate("/student-dashboard");
    } else if (role === "mentor") {
      navigate("/mentor-dashboard");
    } else if (role === "admin") {
      navigate("/admin-dashboard");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic validation
    if (!email || !password) {
      setError("Please enter both email and password");
      setLoading(false);
      return;
    }

    try {
      // ✅ IMPORTANT: Use AuthContext login (NOT manual fetch)
      await login(email, password);
      // Redirect handled automatically by useEffect

    } catch (err) {
      setError(err.message || "Invalid email or password");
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
          maxWidth: "400px",
          borderRadius: "20px",
          backgroundColor: "#E3E6E9",
        }}
      >
        {/* Logo + Title */}
        <div className="text-center mb-4">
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
          <p className="text-muted">Sign in to your account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="alert alert-danger small py-2 mb-3">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-100 fw-semibold"
            style={{
              backgroundColor: "#04353D",
              color: "white",
              borderRadius: "10px",
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <div className="text-center mt-3">
            <small className="text-muted">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                style={{ color: "#04353D", fontWeight: "600" }}
              >
                Create one
              </Link>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
