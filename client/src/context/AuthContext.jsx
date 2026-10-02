import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useToast } from './ToastContext';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Initialize user and token strictly from localStorage, sanitizing legacy mock tokens
  const [token, setToken] = useState(() => {
    try {
      const storedToken = localStorage.getItem('wanderlust_token');
      if (storedToken && (storedToken.startsWith('mock_') || storedToken.split('.').length !== 3)) {
        localStorage.removeItem('wanderlust_token');
        localStorage.removeItem('wanderlust_user');
        return null;
      }
      return storedToken || null;
    } catch (e) {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const storedToken = localStorage.getItem('wanderlust_token');
      if (!storedToken || storedToken.startsWith('mock_') || storedToken.split('.').length !== 3) {
        return null;
      }
      const storedUser = localStorage.getItem('wanderlust_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      return null;
    } 
  });

  const [loading, setLoading] = useState(false);
  const { success, error: toastError } = useToast();

  // Validate session on mount with backend MongoDB user record
  useEffect(() => {
    const verifySession = async () => {
      const currentToken = localStorage.getItem('wanderlust_token');
      if (!currentToken || currentToken.startsWith('mock_') || currentToken.split('.').length !== 3) {
        if (currentToken) {
          localStorage.removeItem('wanderlust_token');
          localStorage.removeItem('wanderlust_user');
          setToken(null);
          setUser(null);
        }
        return;
      }

      try {
        const res = await api.get('/auth/me');
        if (res.data && res.data.success) {
          const freshUser = res.data.data;
          setUser(freshUser);
          localStorage.setItem('wanderlust_user', JSON.stringify(freshUser));
        }
      } catch (err) {
        console.warn('[AuthContext] Session invalid or token expired. Clearing stored credentials:', err.message);
        localStorage.removeItem('wanderlust_token');
        localStorage.removeItem('wanderlust_user');
        setToken(null);
        setUser(null);
      }
    };

    verifySession();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await api.post('/auth/login', { email, password });
      const { token: newToken, ...userData } = res.data.data;

      localStorage.setItem('wanderlust_token', newToken);
      localStorage.setItem('wanderlust_user', JSON.stringify(userData));

      setToken(newToken);
      setUser(userData);
      success(`Welcome back, ${userData.name || 'Traveler'}!`);
      return userData;
    } catch (err) {
      const errMsg =
        err.response?.data?.message || err.message || 'Invalid email or password. Please try again.';
      toastError(errMsg);
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name, email, password, phone) => {
    try {
      setLoading(true);
      const res = await api.post('/auth/register', { name, email, password, phone });
      const { token: newToken, ...userData } = res.data.data;

      localStorage.setItem('wanderlust_token', newToken);
      localStorage.setItem('wanderlust_user', JSON.stringify(userData));

      setToken(newToken);
      setUser(userData);
      success(`Account created! Welcome to WanderLust, ${userData.name}!`);
      return userData;
    } catch (err) {
      const errMsg =
        err.response?.data?.message || err.message || 'Failed to create account. Please try again.';
      toastError(errMsg);
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    // Clear all authentication credentials completely
    try {
      localStorage.removeItem('wanderlust_token');
      localStorage.removeItem('wanderlust_user');
      sessionStorage.removeItem('wanderlust_token');
      sessionStorage.removeItem('wanderlust_user');
    } catch (e) {
      console.error('Error clearing storage on logout', e);
    }

    setToken(null);
    setUser(null);
    success('You have successfully signed out.');
  };

  const updateUser = (newUserData) => {
    setUser((prev) => {
      const updated = { ...prev, ...newUserData };
      localStorage.setItem('wanderlust_user', JSON.stringify(updated));
      return updated;
    });
  };

  const demoLogin = async (type = 'user') => {
    if (type === 'admin') {
      return await login('admin@wanderlust.com', 'Admin@12345');
    } else {
      return await login('demo@wanderlust.com', 'Demo@12345');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user && !!token,
        isAdmin: user?.role === 'admin',
        login,
        signup,
        logout,
        updateUser,
        demoLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
