import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import AdminRoute from "./routes/AdminRoute";

// ✅ Reads role from localStorage
const getUserRole = () => localStorage.getItem("role");
const getToken = () => localStorage.getItem("token");

function App() {
  return (
    <Routes>

      {/* ── Public route ── */}
      <Route path="/" element={<Login />} />

      {/* ── Protected routes (need login) ── */}
      <Route element={<DashboardLayout />}>

        {/* User dashboard — any logged-in user */}
        <Route
          path="/dashboard"
          element={
            getToken()
              ? <UserDashboard />
              : <Navigate to="/" replace />
          }
        />

        {/* Admin dashboard — only role === "admin" */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

      </Route>

      {/* ── Catch-all → redirect to login ── */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;