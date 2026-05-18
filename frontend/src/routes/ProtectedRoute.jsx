import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute() {
  const { user } = useAuthStore();

  // Check if user exists and has a role
  if (!user || !user.role) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}
