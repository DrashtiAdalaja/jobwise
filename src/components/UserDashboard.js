import React from 'react';
import './UserDashboard.css';

function UserDashboard() {
  return (
    <div className="dashboard-container">
      <h2>Welcome to Your Dashboard</h2>
      <div className="dashboard-sections">
        <div className="dashboard-card">
          <h3>Build Resume</h3>
          <p>Create and manage your professional resume.</p>
        </div>
        <div className="dashboard-card">
          <h3>Job Matcher</h3>
          <p>Find jobs that match your skills and interests.</p>
        </div>
        <div className="dashboard-card">
          <h3>Your Profile</h3>
          <p>Update your information and preferences.</p>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;