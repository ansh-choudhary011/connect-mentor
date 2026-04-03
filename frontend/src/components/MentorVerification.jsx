import React, { useState } from 'react';
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';

const aadharPattern = /^\d{12}$/;

const MentorVerification = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [aadharIds, setAadharIds] = useState((user && user.profile && user.profile.aadharIds) || ['']);
  const [experiences, setExperiences] = useState((user && user.profile && user.profile.experiences) || [
    { title: '', years: '', description: '' }
  ]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const updateAadhar = (index, value) => {
    const copy = [...aadharIds];
    copy[index] = value;
    setAadharIds(copy);
  };

  const addAadhar = () => setAadharIds(prev => [...prev, '']);
  const removeAadhar = (index) => setAadharIds(prev => prev.filter((_, i) => i !== index));

  const updateExp = (index, field, value) => {
    const copy = experiences.map((e, i) => i === index ? { ...e, [field]: value } : e);
    setExperiences(copy);
  };
  const addExp = () => setExperiences(prev => [...prev, { title: '', years: '', description: '' }]);
  const removeExp = (index) => setExperiences(prev => prev.filter((_, i) => i !== index));

  const validate = () => {
    // At least one valid aadhar
    const validAadhar = aadharIds.some(id => aadharPattern.test(id));
    if (!validAadhar) {
      setError('Please provide at least one valid 12-digit Aadhar ID.');
      return false;
    }

    // At least one experience with title and years
    const validExp = experiences.some(e => e.title.trim() && e.years && !isNaN(Number(e.years)));
    if (!validExp) {
      setError('Please add at least one experience with a title and numeric years.');
      return false;
    }

    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      // Update user profile in-memory, mark verified
      updateUser({ verified: true, profile: { aadharIds: aadharIds.filter(Boolean), experiences } });
      // Navigate to mentor dashboard
      navigate('/mentor-dashboard');
    } catch (err) {
      setError('Failed to save verification.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: 20 }}>
      <h2 style={{ fontSize: 22, marginBottom: 8 }}>Mentor Verification</h2>
      <p style={{ color: '#555', marginBottom: 12 }}>Provide one or more Aadhar IDs and your experience details to get verified as a mentor.</p>

      {error && (
        <div style={{ color: '#e11d48', background: '#fef2f2', padding: 10, borderRadius: 6, marginBottom: 12 }}>{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <section style={{ marginBottom: 18 }}>
          <h3 style={{ marginBottom: 8 }}>Aadhar IDs</h3>
          {aadharIds.map((id, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input
                value={id}
                onChange={(e) => updateAadhar(idx, e.target.value)}
                placeholder="12-digit Aadhar"
                style={{ flex: 1, padding: '8px 10px' }}
              />
              <button type="button" onClick={() => removeAadhar(idx)} style={{ padding: '6px 10px' }}>Remove</button>
            </div>
          ))}
          <div>
            <button type="button" onClick={addAadhar} style={{ padding: '8px 12px' }}>Add Aadhar</button>
          </div>
        </section>

        <section style={{ marginBottom: 18 }}>
          <h3 style={{ marginBottom: 8 }}>Experiences</h3>
          {experiences.map((exp, idx) => (
            <div key={idx} style={{ border: '1px solid #eee', padding: 10, borderRadius: 6, marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input value={exp.title} onChange={(e) => updateExp(idx, 'title', e.target.value)} placeholder="Role / Title" style={{ flex: 1, padding: '8px 10px' }} />
                <input value={exp.years} onChange={(e) => updateExp(idx, 'years', e.target.value)} placeholder="Years" style={{ width: 100, padding: '8px 10px' }} />
              </div>
              <div>
                <textarea value={exp.description} onChange={(e) => updateExp(idx, 'description', e.target.value)} placeholder="Short description" style={{ width: '100%', minHeight: 60, padding: 8 }} />
              </div>
              <div style={{ marginTop: 8 }}>
                <button type="button" onClick={() => removeExp(idx)} style={{ padding: '6px 10px' }}>Remove Experience</button>
              </div>
            </div>
          ))}
          <div>
            <button type="button" onClick={addExp} style={{ padding: '8px 12px' }}>Add Experience</button>
          </div>
        </section>

        <div style={{ display: 'flex', gap: 12 }}>
          <button type="submit" className="btn-primary" disabled={saving} style={{ padding: '10px 14px' }}>{saving ? 'Saving...' : 'Submit Verification'}</button>
          <button type="button" onClick={() => navigate('/mentor-dashboard')} style={{ padding: '10px 14px' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default MentorVerification;
