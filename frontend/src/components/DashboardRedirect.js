import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />;
  if (user.role === 'seller') return <Navigate to="/dashboard" />;
  return <Navigate to="/customer/dashboard" />;
};

export default DashboardRedirect;
