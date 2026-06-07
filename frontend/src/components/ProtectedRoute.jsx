import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) {
    // Not logged in → redirect to login
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    // Wrong role → redirect to home or login
    return <Navigate to="/" />;
  }

  // Authorized → render children
  return children;
};

export default ProtectedRoute;

