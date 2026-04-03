import React, { useEffect, useState } from "react";
import { Award, Star, Trophy } from "lucide-react";

const AchievementsPanel = () => {
  const [achievements, setAchievements] = useState({ tokens: 0, badges: [], rank: 0, progress: 0 });
  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/achievements", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) return;
        const data = await res.json();
        setAchievements({ tokens: data.tokens || 0, badges: data.badges || [], rank: data.rank || 0, progress: data.progress || 0 });
      } catch (err) {
        // noop
      }
    };
    fetchAchievements();
  }, []);

  return (
    <div className="container bg-[#E3E6E9] rounded-4 p-4 my-4">
      <h2 className="text-[#04353D] fw-bold mb-4">My Achievements 🏅</h2>

      {/* Top Stats Section */}
      <div className="row g-4">
        {/* Tokens */}
        <div className="col-md-4">
          <div className="card text-center border-0 shadow-sm rounded-4">
            <div className="card-body">
              <Trophy size={28} className="text-[#5AC5C8] mb-2" />
              <h5 className="fw-semibold text-[#04353D]">Tokens Earned</h5>
              <h3 className="fw-bold text-[#04353D]">{achievements.tokens}</h3>
            </div>
          </div>
        </div>

        {/* Rank */}
        <div className="col-md-4">
          <div className="card text-center border-0 shadow-sm rounded-4">
            <div className="card-body">
              <Star size={28} className="text-[#5AC5C8] mb-2" />
              <h5 className="fw-semibold text-[#04353D]">Leaderboard Rank</h5>
              <h3 className="fw-bold text-[#04353D]">#{achievements.rank}</h3>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="col-md-4">
          <div className="card text-center border-0 shadow-sm rounded-4">
            <div className="card-body">
              <Award size={28} className="text-[#5AC5C8] mb-2" />
              <h5 className="fw-semibold text-[#04353D]">Next Level Progress</h5>
              <div
                className="progress"
                style={{ height: "10px", backgroundColor: "#d0f0f4" }}
              >
                <div
                  className="progress-bar"
                  style={{
                    width: `${achievements.progress}%`,
                    backgroundColor: "#5AC5C8",
                  }}
                  role="progressbar"
                ></div>
              </div>
              <small className="text-[#04353D] opacity-75">
                {achievements.progress}% completed
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="mt-5">
        <h5 className="fw-semibold text-[#04353D] mb-3">Your Badges</h5>
        <div className="d-flex flex-wrap gap-3">
          {achievements.badges.map((badge, index) => (
            <span
              key={index}
              className="badge rounded-pill p-3 fs-6 d-flex align-items-center justify-content-center shadow-sm badge-hover"
              style={{
                background: "linear-gradient(135deg, #5AC5C8, #04353D)",
                color: "#fff",
                minWidth: "150px",
                textAlign: "center",
              }}
            >
              🏆 {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Inline Styles for hover */}
      <style>{`
        .badge-hover {
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }
        .badge-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default AchievementsPanel;
