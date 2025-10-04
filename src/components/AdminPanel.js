import React from 'react';
import './AdminPanel.css';

function AdminPanel() {
  const stats = {
    totalUsers: 120,
    totalResumes: 85,
    jobMatches: 45,
    feedbacks: 12
  };

  return (
    <div className="admin-panel">
      <h2>Admin Dashboard</h2>
      <div className="admin-cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <h3>Resumes Created</h3>
          <p>{stats.totalResumes}</p>
        </div>
        <div className="card">
          <h3>Jobs Matched</h3>
          <p>{stats.jobMatches}</p>
        </div>
        <div className="card">
          <h3>Feedbacks</h3>
          <p>{stats.feedbacks}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;