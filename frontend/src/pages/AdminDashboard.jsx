import React from 'react';
import DashboardHeader from '../components/DashboardHeader';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-white">
      <DashboardHeader />
      <main className="flex items-center justify-center" style={{ minHeight: '70vh' }}>
        <h1 className="text-3xl font-semibold">Welcome Admin Dashboard</h1>
      </main>
    </div>
  );
};

export default AdminDashboard;
