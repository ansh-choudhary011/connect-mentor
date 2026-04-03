import React from 'react';
import { Button, Badge } from 'react-bootstrap';

const SidebarMentor = ({ user, setActiveTab, notifications }) => {
  return (
    <aside
      className="d-flex flex-column p-3 text-white"
      style={{
        width: '260px',
        minHeight: '100vh',
        backgroundColor: '#04353D',
        borderRight: '1px solid #5AC5C8',
      }}
    >
      {/* Mentor Profile */}
      <div className="mb-4 text-center">
        <img
          src={user?.profile?.avatar || user?.avatar || '/images/connectLogo.png'}
          alt="avatar"
          className="rounded-circle mb-2"
          style={{
            width: 80,
            height: 80,
            objectFit: 'cover',
            border: '2px solid #5AC5C8'
          }}
        />
        <div className="fw-bold">
          {user?.firstName} {user?.lastName}
        </div>
        <div className="text-light" style={{ fontSize: '0.8rem' }}>
          {user?.email}
        </div>
      </div>

      {/* SECONDARY FEATURES (Correct Placement) */}
      <div className="d-flex flex-column gap-2">

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Profile')}
        >
          Profile Management
        </Button>

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Earnings')}
        >
          Earnings & Payments
        </Button>

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Tools')}
        >
          Mentorship Tools
        </Button>

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Activity Feed')}
        >
          Activity Feed
        </Button>

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Notifications')}
          className="d-flex justify-content-between align-items-center"
        >
          Notifications
          {notifications?.length > 0 && (
            <Badge bg="danger" pill>{notifications.length}</Badge>
          )}
        </Button>

        <Button
          variant="outline-light"
          onClick={() => setActiveTab('Settings')}
        >
          Account Settings
        </Button>
      </div>

      {/* Footer */}
      <div
        className="mt-auto text-center"
        style={{ fontSize: '0.75rem', color: '#b0c4c7' }}
      >
        ConnectMentor © 2026
      </div>
    </aside>
  );
};

export default SidebarMentor;
