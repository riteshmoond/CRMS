import config from '../../config';
import { formatResponse, handleError, getAuthHeader } from '../../utils/common';

/**
 * Admin User Management Services
 * Handles user CRUD operations
 */

/**
 * Get all users - GET /admin/users
 */
export const getUsers = async (token) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/users`, {
      method: 'GET',
      headers: getAuthHeader(token)
    });

    const result = await response.json();

    if (result.success) {
      return formatResponse(true, result.message, result.data, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

/**
 * Create user - POST /admin/users
 */
export const createUser = async (token, userData) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/users`, {
      method: 'POST',
      headers: getAuthHeader(token),
      body: JSON.stringify(userData)
    });

    const result = await response.json();

    if (result.success) {
      return formatResponse(true, result.message, result.data, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

/**
 * Block/Unblock user - PUT /admin/users/access/:id
 */
export const toggleBlockUser = async (token, userId) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/users/access/${userId}`, {
      method: 'PUT',
      headers: getAuthHeader(token)
    });

    const result = await response.json();

    if (result.success) {
      return formatResponse(true, result.message, result.data, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

/**
 * Update user password - PUT /admin/users/:id/password
 */
export const updateUserPassword = async (token, userId, passwordData) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/users/${userId}/password`, {
      method: 'PUT',
      headers: getAuthHeader(token),
      body: JSON.stringify(passwordData)
    });

    const result = await response.json();

    if (result.success) {
      return formatResponse(true, result.message, result.data, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

export default {
  getUsers,
  createUser,
  toggleBlockUser,
  updateUserPassword
};
