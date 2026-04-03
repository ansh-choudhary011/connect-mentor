import React from 'react';

const FullScreenImageSection = () => {
  return (
    <section className="fullscreen-image-section">
      <div className="fullscreen-image-container">
        <img 
          src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" 
          alt="Professional developers collaborating around a wooden table with laptops" 
          className="fullscreen-image"
        />
        <div className="image-overlay">
          <div className="overlay-content">
            <h2 className="overlay-title">Collaborate with Expert Developers</h2>
            <p className="overlay-subtitle">
              Join thousands of developers in live coding sessions, get instant feedback, 
              and accelerate your learning journey with personalized mentorship.
            </p>
            <div className="overlay-stats">
              <div className="stat-item">
                <span className="stat-number">12,000+</span>
                <span className="stat-label">Active Mentors</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50,000+</span>
                <span className="stat-label">Sessions Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Available Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullScreenImageSection;
