import { useState, useEffect } from 'react';

/**
 * Custom hook for authentication state.
 * Starter file — expand during demo.
 */
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Implement token validation and user fetch
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // TODO: Implement login API call
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return { user, isAuthenticated, loading, login, logout };
};
