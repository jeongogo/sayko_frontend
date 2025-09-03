import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/authApi';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const currentUser = await authApi.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.log('Auth check failed:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    try {
      const response = await authApi.signIn({ email, password });
      await authApi.storeToken(response.token);
      setUser(response.user);
      return true;
    } catch (error) {
      console.log('Sign in failed:', error);
      return false;
    }
  };

  const signUp = async (email, password, username, learningLevel) => {
    try {
      const response = await authApi.signUp({
        email,
        password,
        username,
        learningLevel,
      });
      await authApi.storeToken(response.token);
      setUser(response.user);
      return true;
    } catch (error) {
      console.log('Sign up failed:', error);
      return false;
    }
  };

  const signOut = async () => {
    try {
      await authApi.signOut();
      await authApi.removeToken();
      setUser(null);
    } catch (error) {
      console.log('Sign out failed:', error);
    }
  };

  const requireAuth = (onUnauthenticated) => {
    if (!user) {
      onUnauthenticated();
      return false;
    }
    return true;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    signIn,
    signUp,
    signOut,
    requireAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};