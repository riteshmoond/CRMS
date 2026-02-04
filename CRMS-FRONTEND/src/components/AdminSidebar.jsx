import React from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * Admin Sidebar Component
 * Displays navigation menu and logout button
 * Uses useAuth hook for admin information
 */
export default function AdminSidebar({ activeTab, setActiveTab, onLogout, loading }) {
  const { admin } = useAuth();
  
  const menuItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'reports', label: '📈 Reports', icon: '📈' },
    { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
  ];

  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <h1>🔐 CRMS Admin</h1>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
            disabled={loading}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="admin-profile">
          <div className="profile-avatar">👤</div>
          <div className="profile-info">
            <p className="profile-name">{admin?.email?.split('@')[0] || 'Admin'}</p>
            <p className="profile-role">Administrator</p>
          </div>
        </div>
        <button 
          className="logout-btn" 
          onClick={onLogout}
          disabled={loading}
        >
          {loading ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </div>
  );
}
