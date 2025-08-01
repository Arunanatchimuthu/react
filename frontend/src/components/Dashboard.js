import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, signout } = useAuth();

  const handleSignout = () => {
    signout();
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>Welcome to Your Dashboard</h1>
          <p>You are successfully logged in!</p>
        </div>

        <div className="user-info">
          <div className="info-item">
            <label>Name:</label>
            <span>{user?.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
          <div className="info-item">
            <label>User ID:</label>
            <span>{user?.id}</span>
          </div>
        </div>

        <div className="dashboard-actions">
          <button onClick={handleSignout} className="signout-button">
            Sign Out
          </button>
        </div>

        <div className="dashboard-footer">
          <p>This is a protected route. Only authenticated users can see this page.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 