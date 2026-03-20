import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;

  if (role && role !== userRole) {
    if (userRole === "ADMIN") return <Navigate to="/" />;
    if (userRole === "TEACHER") return <Navigate to="/faculty/" />;
    if (userRole === "STUDENT") return <Navigate to="/student/" />;
    if (userRole === "PARENT") return <Navigate to="/parent/" />;

    return <Navigate to="/" />;
  }

  return <Outlet />;
}
