import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../Context/UserContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useUser();

  if (!user) {
    // user not logged in -> go to login
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
