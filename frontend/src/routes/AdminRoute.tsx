import { Navigate } from "react-router-dom";

// ✅ Protects /admin — only allows users with role === "admin"
// If not logged in → redirects to /login
// If logged in but not admin → redirects to /dashboard

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    // Not logged in at all → go to login
    return <Navigate to="/" replace />;
  }

  if (role !== "admin") {
    // Logged in but not admin → go to user dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // ✅ Is admin → show the page
  return <>{children}</>;
};

export default AdminRoute;