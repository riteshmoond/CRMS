import config from '../../config';
import { formatResponse, handleError, getAuthHeader, storeToken, clearToken } from '../../utils/common';

/**
 * Admin Authentication Services
 * Handles sign in and sign out API calls
 */

/**
 * Sign in - POST /admin/auth/signin
 */
export const signIn = async (email, password) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.toLowerCase(),
        password
      })
    });

    const result = await response.json();

    if (result.success) {
      // Store JWT token
      storeToken(result.data);
      return formatResponse(true, result.message, result.data, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

/**
 * Sign out - POST /admin/auth/signout
 */
export const signout = async (token) => {
  try {
    const response = await fetch(`${config.API_BASE_URL}/admin/auth/signout`, {
      method: 'POST',
      headers: getAuthHeader(token)
    });

    const result = await response.json();

    if (result.success) {
      clearToken();
      return formatResponse(true, result.message, {}, {});
    } else {
      return formatResponse(false, result.message, {}, result.error);
    }
  } catch (error) {
    return handleError(error);
  }
};

export default {
  signIn,
  signout
};
