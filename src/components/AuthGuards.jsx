import React from "react";
import { Navigate, Outlet } from "react-router-dom";

/**
 * Returns the appropriate dashboard route based on user role stored in localStorage
 */
export const getDashboardPath = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return "/login";

    const userStr = localStorage.getItem("user");
    if (!userStr) return "/customer";

    const user = JSON.parse(userStr);
    switch (user?.role) {
      case "admin":
        return "/admin";
      case "tailor":
        return "/tailor";
      case "shop":
        return "/shop";
      case "customer":
      default:
        return "/customer";
    }
  } catch (err) {
    return "/customer";
  }
};

/**
 * PublicRoute: Redirects authenticated users away from public auth routes (like /login, /register)
 * to their respective dashboard.
 */
export const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to={getDashboardPath()} replace />;
  }
  return children ? children : <Outlet />;
};

/**
 * ProtectedRoute: Protects dashboard routes.
 * - Redirects unauthenticated users to /login.
 * - Redirects users with unauthorized roles to their own dashboard.
 */
export const ProtectedRoute = ({ allowedRoles, children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    try {
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      if (!user || !allowedRoles.includes(user.role)) {
        return <Navigate to={getDashboardPath()} replace />;
      }
    } catch (err) {
      return <Navigate to="/login" replace />;
    }
  }

  return children ? children : <Outlet />;
};
