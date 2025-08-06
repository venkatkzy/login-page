import React, { type JSX } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../redux/store";

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isLoggedin = useSelector((state: RootState) => state.login.isLoggedin);
  console.log("ProtectedRoute isLoggedin", isLoggedin);

  if (!isLoggedin) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
