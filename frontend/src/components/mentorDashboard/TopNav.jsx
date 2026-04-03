// src/components/mentorDashboard/TopNav.jsx
import React from 'react';

const TOP_TABS = [
  'Overview',
  'Interaction',      // NEW (Student Requests)
  'Chat',             // NEW (Mentor Chat)
  'Student Queries',  // Doubts
  'My Sessions',
  'Feedback',
  'Analytics'
];

const TopNav = ({ activeTab, setActiveTab }) => {
  return (
    <nav
      style={{
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        marginBottom: 16,
        backgroundColor: '#04353D',
        padding: '10px 16px',
        borderRadius: 8,
        border: '1px solid #5AC5C8',
      }}
    >
      {TOP_TABS.map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          style={{
            padding: '8px 16px',
            borderRadius: 6,
            border: 'none',
            backgroundColor: activeTab === tab ? '#5AC5C8' : '#06585B',
            color: activeTab === tab ? '#04353D' : '#fff',
            fontWeight: activeTab === tab ? 600 : 500,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
};

export default TopNav;
