import React, { useEffect, useState } from 'react';

const HeroIllustration = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-illustration">
      <div className="illustration-elements">
        {/* Recording dot */}
        <div className="recording-dot">
          <div className="dot-outer">
            <div className="dot-inner"></div>
          </div>
          <div className="recording-lines">
            <div className="line line-1"></div>
            <div className="line line-2"></div>
            <div className="line line-3"></div>
          </div>
        </div>

        {/* Main developer character */}
        <div className="developer-character">
          <div className="developer-circle">
            <div className="developer-face">
              <div className="hair"></div>
              <div className="eyes">
                <div className="eye left-eye"></div>
                <div className="eye right-eye"></div>
              </div>
              <div className="smile"></div>
            </div>
            <div className="developer-body">
              <div className="arms">
                <div className="arm left-arm"></div>
                <div className="arm right-arm"></div>
              </div>
              <div className="laptop">
                <div className="laptop-screen"></div>
                <div className="laptop-keyboard"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Task completion indicator */}
        <div className="task-indicator">
          <div className="task-window">
            <div className="window-header">
              <div className="window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
            </div>
            <div className="window-content">
              <div className="checkmark">✓</div>
            </div>
          </div>
          <div className="small-avatar">
            <div className="avatar-face"></div>
          </div>
        </div>

        {/* Floating code elements */}
        <div className="floating-elements">
          <div className="code-bracket">{'{ }'}</div>
          <div className="code-tag">{'</>'}</div>
        </div>
      </div>
    </div>
  );
};

export default HeroIllustration;
