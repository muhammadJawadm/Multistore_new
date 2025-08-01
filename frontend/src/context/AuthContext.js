import React, { createContext, useContext, useState, useEffect } from 'react';
// import { getUserByEmail } from '../data/mock';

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
    // Check for stored user on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials, role) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...credentials, role }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      // Force dashboard update by dispatching a custom event
      window.dispatchEvent(new Event('authChange'));
      return data.user;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (userData, role) => {
    try {
      const response = await fetch(`http://localhost:5000/api/${role}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Signup failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('authChange'));
  };

  const isAuthenticated = () => {
    return !!user && !!localStorage.getItem('token');
  };

  const isCustomer = () => {
    return user?.role === 'customer';
  };

  const isStoreOwner = () => {
    return user?.role === 'seller';
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated,
    isCustomer,
    isStoreOwner
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};