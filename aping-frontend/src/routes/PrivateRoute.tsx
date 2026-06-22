import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function PrivateRoute({
  children,
  allowedRoles,
}: PrivateRouteProps) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Belum login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Role tidak sesuai
  if (!allowedRoles.includes(role || "")) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}