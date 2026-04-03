import React from 'react';
import DashboardHeader from '../components/DashboardHeader';
import MentorVerification from '../components/MentorVerification';

const MentorVerificationPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <DashboardHeader />
      <main style={{ minHeight: '70vh', padding: 20 }}>
        <MentorVerification />
      </main>
    </div>
  );
};

export default MentorVerificationPage;
