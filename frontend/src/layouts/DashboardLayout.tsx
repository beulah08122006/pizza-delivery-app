import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  const location = useLocation();
  const isUserDashboard = location.pathname === "/dashboard";

  // ✅ User dashboard has its OWN full layout (navbar, cart, hero)
  // So we just render it directly with NO wrapper
  if (isUserDashboard) {
    return <Outlet />;
  }

  // ✅ Admin and other pages get the dark sidebar
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{
        marginLeft: "220px",
        flex: 1,
        minHeight: "100vh",
        background: "#0d0d12",
      }}>
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;