import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


const Navbar = () => {
  const { user, logout } = useAuth();

  const mentorshipItems = [
    { name: "Find a Mentor", desc: "1:1 live mentoring sessions" },
    { name: "Book Code Review", desc: "Get expert feedback on your code" },
    { name: "Project Help", desc: "Guidance for your projects" },
    { name: "Interview Prep", desc: "Practice with experienced devs" },
  ];

  const expertHelpItems = [
    { name: "Debug Support", desc: "Fix bugs and resolve issues fast" },
    { name: "Architecture Review", desc: "Refine your code structure" },
    { name: "Best Practices", desc: "Follow industry coding standards" },
    { name: "Performance Tips", desc: "Optimize your applications" },
  ];

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top shadow-sm px-4 py-2">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <img
            src="/images/connectLogo.png"
            alt="Connect-Mentor"
            style={{ height: "32px", marginRight: "8px" }}
          />
          Connect-Mentor
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          {/* Left Section */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Mentorship Dropdown */}
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle fw-semibold"
                to="#"
                id="mentorshipDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Mentorship
              </Link>
              <ul
                className="dropdown-menu border-0 shadow-sm p-2"
                aria-labelledby="mentorshipDropdown"
                style={{ minWidth: "260px" }}
              >
                {mentorshipItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      to="/"
                      className="dropdown-item py-2"
                      style={{ whiteSpace: "normal" }}
                    >
                      <strong>{item.name}</strong>
                      <div className="small text-muted">{item.desc}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* Expert Help Dropdown */}
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle fw-semibold"
                to="#"
                id="expertHelpDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Expert Help
              </Link>
              <ul
                className="dropdown-menu border-0 shadow-sm p-2"
                aria-labelledby="expertHelpDropdown"
                style={{ minWidth: "260px" }}
              >
                {expertHelpItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      to="/"
                      className="dropdown-item py-2"
                      style={{ whiteSpace: "normal" }}
                    >
                      <strong>{item.name}</strong>
                      <div className="small text-muted">{item.desc}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            {/* More Dropdown */}
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle fw-semibold"
                to="#"
                id="moreDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                More
              </Link>
              <ul
                className="dropdown-menu border-0 shadow-sm"
                aria-labelledby="moreDropdown"
              >
                <li><Link className="dropdown-item" to="/">How it Works</Link></li>
                <li><Link className="dropdown-item" to="/success">Success Stories</Link></li>
                <li><Link className="dropdown-item" to="/about">About Us</Link></li>
                <li><Link className="dropdown-item" to="/blog">Blog</Link></li>
                <li><Link className="dropdown-item" to="/contact">Contact Us</Link></li>
              </ul>
            </li>
          </ul>

          {/* Right Section */}
          <ul className="navbar-nav d-flex align-items-center">
            {/* Become a Mentor */}
            <li className="nav-item me-3">
              <Link
                to="/signup"
                className="btn fw-semibold"
                style={{
                  border: "2px solid #00a0b0",
                  color: "#00a0b0",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#00a0b0";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#00a0b0";
                }}
              >
                Become a Mentor
              </Link>
            </li>

            {/* Auth Section */}
            {user ? (
              <>
                <li className="nav-item me-3">
                  <Link
                    to={`/${user.role.toLowerCase()}-dashboard`}
                    className="btn btn-outline-dark btn-sm"
                  >
                    {user.name || "Dashboard"}
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={logout}
                  >
                    Log out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item me-2">
                  <Link className="nav-link text-dark fw-semibold" to="/login">
                    Log in
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-dark btn-sm px-3" to="/signup">
                    Sign up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
