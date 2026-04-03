// src/components/mentorDashboard/AccountSettings.jsx
import React, { useEffect, useState } from 'react';

const AccountSettings = ({ onSave, initial = {}, user }) => {
  // Core Account States (synced with backend user model)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mentor Specific Settings (platform level)
  const [availabilityOnline, setAvailabilityOnline] = useState(true);
  const [notifyNewRequests, setNotifyNewRequests] = useState(true);
  const [notifySessions, setNotifySessions] = useState(true);
  const [notifyFeedback, setNotifyFeedback] = useState(true);
  const [emailOnMessage, setEmailOnMessage] = useState(true);
  const [muteAllSounds, setMuteAllSounds] = useState(false);

  // 🔥 IMPORTANT: Sync state when user/initial loads (fixes empty fields bug)
  useEffect(() => {
    if (user) {
      setEmail(user.email || '');
    }

    if (initial) {
      setAvailabilityOnline(initial.availabilityOnline ?? true);
      setNotifyNewRequests(initial.notifyNewRequests ?? true);
      setNotifySessions(initial.notifySessions ?? true);
      setNotifyFeedback(initial.notifyFeedback ?? true);
      setEmailOnMessage(initial.emailOnMessage ?? true);
      setMuteAllSounds(initial.muteAllSounds ?? false);
    }
  }, [user, initial]);

  const handleSave = () => {
    const payload = {
      email,
      ...(password && { password }), // only send if entered
      settings: {
        availabilityOnline,
        notifyNewRequests,
        notifySessions,
        notifyFeedback,
        emailOnMessage,
        muteAllSounds,
      },
    };

    onSave && onSave(payload);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-3">
        <h3 style={{ fontWeight: 700, color: '#04353D' }}>
          Account & Mentor Settings
        </h3>
        <p className="text-muted mb-0">
          Manage your account, availability, and notification preferences.
        </p>
      </div>

      {/* Account Section */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Account Information</h5>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="form-label fw-semibold">New Password</label>
            <input
              className="form-control"
              type="password"
              placeholder="Leave blank to keep current password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Mentor Availability */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Mentor Availability</h5>
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={availabilityOnline}
              onChange={(e) => setAvailabilityOnline(e.target.checked)}
              id="availabilitySwitch"
            />
            <label className="form-check-label fw-medium" htmlFor="availabilitySwitch">
              {availabilityOnline ? 'Online (Available for Sessions)' : 'Offline (Not Available)'}
            </label>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Mentorship Notifications</h5>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={notifyNewRequests}
              onChange={(e) => setNotifyNewRequests(e.target.checked)}
              id="notifyRequests"
            />
            <label className="form-check-label" htmlFor="notifyRequests">
              New student session requests
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={notifySessions}
              onChange={(e) => setNotifySessions(e.target.checked)}
              id="notifySessions"
            />
            <label className="form-check-label" htmlFor="notifySessions">
              Upcoming and live session alerts
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={notifyFeedback}
              onChange={(e) => setNotifyFeedback(e.target.checked)}
              id="notifyFeedback"
            />
            <label className="form-check-label" htmlFor="notifyFeedback">
              Feedback and ratings notifications
            </label>
          </div>

          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              checked={emailOnMessage}
              onChange={(e) => setEmailOnMessage(e.target.checked)}
              id="emailMessages"
            />
            <label className="form-check-label" htmlFor="emailMessages">
              Email me when I receive a new student message
            </label>
          </div>
        </div>
      </div>

      {/* Sound Settings */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Sound & Alerts</h5>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              checked={muteAllSounds}
              onChange={(e) => setMuteAllSounds(e.target.checked)}
              id="muteSounds"
            />
            <label className="form-check-label" htmlFor="muteSounds">
              Mute all dashboard sounds (requests, sessions, messages)
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="d-flex justify-content-end">
        <button
          className="btn"
          onClick={handleSave}
          style={{
            backgroundColor: '#04353D',
            color: '#fff',
            padding: '10px 24px',
            fontWeight: 600,
            borderRadius: '8px',
          }}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default AccountSettings;
