import React, { useState, useEffect } from 'react';
import { UserService } from '../services/admin';
import { useAuth } from '../hooks/useAuth';

/**
 * User Management Component
 * Uses UserService to fetch and manage users from API
 * Follows backend response pattern
 */
export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  const { token } = useAuth();

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, [token]);

  const fetchUsers = async () => {
    if (!token) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await UserService.getUsers(token);
      if (response.success) {
        setUsers(response.data || []);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Fetch users error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email || !newUser.password) {
      setError('All fields are required');
      return;
    }

    try {
      const response = await UserService.createUser(token, newUser);
      if (response.success) {
        setNewUser({ name: '', email: '', password: '' });
        setShowAddForm(false);
        fetchUsers(); // Refresh user list
      } else { 
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to add user');
      console.error('Add user error:', err);
    }
  };

  const handleToggleBlockUser = async (userId) => {
    try {
      const response = await UserService.toggleBlockUser(token, userId);
      if (response.success) {
        fetchUsers(); // Refresh user list
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to update user status');
      console.error('Toggle block user error:', err);
    }
  };

  return (
    <div className="content-area">
      <div className="section-header">
        <h2>User Management</h2>
        <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add User'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showAddForm && (
        <form className="add-user-form" onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            required
          />
          <button type="submit" className="btn-success">Add User</button>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.isBlocked ? 'blocked' : 'active'}`}>
                      {user.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="actions">
                    <button 
                      className={`btn-${user.isBlocked ? 'unblock' : 'block'}`}
                      onClick={() => handleToggleBlockUser(user.id)}
                    >
                      {user.isBlocked ? 'Unblock' : 'Block'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-data">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
