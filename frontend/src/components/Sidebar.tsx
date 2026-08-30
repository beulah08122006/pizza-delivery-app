import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const navLinks = [
    { to: "/dashboard", label: "My Menu", icon: "🍕" },
    ...(role === "admin" ? [{ to: "/admin", label: "Admin Panel", icon: "👑" }] : []),
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .sidebar {
          width: 220px;
          min-height: 100vh;
          background: #1a1008;
          display: flex;
          flex-direction: column;
          padding: 28px 16px;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          z-index: 50;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Fraunces', serif;
          font-size: 20px;
          font-weight: 900;
          color: #ffffff;
          margin-bottom: 32px;
          padding: 0 8px;
          text-decoration: none;
        }

        .sidebar-logo span { color: #f97316; }

        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 10px 12px;
          margin-bottom: 28px;
        }

        .user-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f97316, #ea580c);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .user-info { min-width: 0; }

        .user-name {
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-role {
          font-size: 11px;
          color: rgba(255,255,255,0.35);
          text-transform: capitalize;
          margin-top: 1px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .nav-label {
          font-size: 10px;
          font-weight: 600;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 0 10px;
          margin-bottom: 6px;
          margin-top: 8px;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.5);
          transition: all 0.2s ease;
        }

        .sidebar-link:hover {
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.9);
        }

        .sidebar-link.active {
          background: rgba(249,115,22,0.18);
          color: #f97316;
          font-weight: 600;
          border: 1px solid rgba(249,115,22,0.25);
        }

        .link-icon {
          font-size: 17px;
          flex-shrink: 0;
        }

        .sidebar-divider {
          height: 1px;
          background: rgba(255,255,255,0.07);
          margin: 16px 0;
        }

        .logout-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,100,100,0.6);
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          background: transparent;
          font-family: 'Plus Jakarta Sans', sans-serif;
          width: 100%;
          text-align: left;
        }

        .logout-link:hover {
          background: rgba(239,68,68,0.12);
          color: #f87171;
        }

        .sidebar-footer {
          font-size: 11px;
          color: rgba(255,255,255,0.15);
          text-align: center;
          padding: 0 8px;
          line-height: 1.5;
        }
      `}</style>

      <div className="sidebar">
        {/* Logo */}
        <Link to="/dashboard" className="sidebar-logo">
          🍕 Pizza<span>HQ</span>
        </Link>

        {/* User info */}
        <div className="sidebar-user">
          <div className="user-avatar">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="user-info">
            <div className="user-name">{userName}</div>
            <div className="user-role">{role || "user"}</div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="sidebar-nav">
          <div className="nav-label">Navigation</div>

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`sidebar-link ${location.pathname === link.to ? "active" : ""}`}
            >
              <span className="link-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}

          <div className="sidebar-divider" />

          <button className="logout-link" onClick={handleLogout}>
            <span className="link-icon">🚪</span>
            Logout
          </button>
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          PizzaHQ © 2025<br />
          Made with 🍕 & ❤️
        </div>
      </div>
    </>
  );
}

export default Sidebar;