import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// roles: array of allowed roles (e.g. ['student','mentor'])
const ProtectedRoute = ({ children, roles = [] }) => {
  const { user } = useAuth();

  if (!user) {
    // not logged in
    return <Navigate to="/login" replace />;
  }

 if (roles.length > 0 && !roles.includes(user.role?.toLowerCase())) {
    // logged in but role not allowed
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
