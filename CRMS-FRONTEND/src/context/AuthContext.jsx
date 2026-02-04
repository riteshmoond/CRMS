import React, { createContext, useState, useCallback, useEffect } from 'react';
import { getStoredToken } from '../utils/common';

/**
 * Auth Context for managing authentication state across the app
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = getStoredToken();
    if (storedToken) {
      setToken(storedToken);
      // Optionally verify token validity here
    }
    setIsLoading(false);
  }, []);

  const login = useCallback((adminData, jwtToken) => {
    setAdmin(adminData);
    setToken(jwtToken);
    setError(null);
  }, []);

  const logout = useCallback(() => {
    setAdmin(null);
    setToken(null);
    setError(null);
  }, []);

  const setAuthError = useCallback((errorMessage) => {
    setError(errorMessage);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    admin,
    token,
    isLoading,
    error,
    login,
    logout,
    setAuthError,
    clearError,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
