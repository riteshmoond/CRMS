import React, { useState, useEffect } from 'react';
import { UserService } from '../services/admin';
import { useAuth } from '../hooks/useAuth';

/**
 * Admin Dashboard Component
 * Displays statistics and dashboard information
 * Fetches user data from backend API
 */
export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Users', value: '0', color: '#3498db' },
    { label: 'Active Users', value: '0', color: '#2ecc71' },
    { label: 'Blocked Users', value: '0', color: '#e74c3c' },
  ]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const fetchDashboardData = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const response = await UserService.getUsers(token);
      if (response.success && Array.isArray(response.data)) {
        const users = response.data;
        const totalUsers = users.length;
        const activeUsers = users.filter(u => !u.isBlocked).length;
        const blockedUsers = users.filter(u => u.isBlocked).length;

        setStats([
          { label: 'Total Users', value: totalUsers.toString(), color: '#3498db' },
          { label: 'Active Users', value: activeUsers.toString(), color: '#2ecc71' },
          { label: 'Blocked Users', value: blockedUsers.toString(), color: '#e74c3c' },
        ]);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-area">
      <div className="dashboard-header">
        <h2>Welcome to Admin Dashboard</h2>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      {loading ? (
        <div className="loading">Loading dashboard data...</div>
      ) : (
        <>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
                <h3>{stat.label}</h3>
                <p className="stat-value">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="dashboard-section">
            <h3>System Information</h3>
            <div className="info-box">
              <p><strong>System Status:</strong> <span className="badge success">Online</span></p>
              <p><strong>Last Sync:</strong> {new Date().toLocaleString()}</p>
              <p><strong>Backend API:</strong> Connected</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
