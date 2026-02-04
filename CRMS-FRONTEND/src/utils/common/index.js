/**
 * Common utility functions for API responses and data handling
 */

// Standard success response formatter
export const SuccessResponse = {
  success: true,
  message: 'Request processed successfully',
  data: {},
  error: {}
};

// Standard error response formatter
export const ErrorResponse = {
  success: false,
  message: 'Something went wrong',
  data: {},
  error: {}
};

/**
 * Format API response to standard format
 */
export const formatResponse = (success, message, data = {}, error = {}) => {
  return {
    success,
    message,
    data,
    error
  };
};

/**
 * Handle API errors consistently
 */
export const handleError = (error) => {
  console.error('API Error:', error);
  if (error.response) {
    return {
      success: false,
      message: error.response.data?.message || 'API Error',
      data: {},
      error: error.response.data?.error || { message: error.message }
    };
  }
  return {
    success: false,
    message: 'Network Error',
    data: {},
    error: { message: error.message }
  };
};

/**
 * Get authorization header with token
 */
export const getAuthHeader = (token) => {
  return {
    'Authorization': `${token}`,
    'Content-Type': 'application/json'
  };
};

/**
 * Check if token is valid
 */
export const isTokenValid = (token) => {
  if (!token) return false;
  try {
    // Basic token validation
    return token.length > 0;
  } catch (error) {
    return false;
  }
};

/**
 * Store token in localStorage
 */
export const storeToken = (token) => {
  if (token) {
    localStorage.setItem('adminToken', token);
  }
};

/**
 * Retrieve token from localStorage
 */
export const getStoredToken = () => {
  return localStorage.getItem('adminToken');
};

/**
 * Clear token from localStorage
 */
export const clearToken = () => {
  localStorage.removeItem('adminToken');
};

export default {
  SuccessResponse,
  ErrorResponse,
  formatResponse,
  handleError,
  getAuthHeader,
  isTokenValid,
  storeToken,
  getStoredToken,
  clearToken
};
