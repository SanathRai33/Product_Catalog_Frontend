import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { UseAuth } from "../contexts/AuthContext";

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { logstatus, loading, user } = UseAuth();
  const location = useLocation();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!logstatus) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};
