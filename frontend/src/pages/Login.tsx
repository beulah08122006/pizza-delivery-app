import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const navigate = useNavigate();

  // Demo account details
  const demoUser = {
    email: "test@example.com",
    password: "1234",
  };

  const demoAdmin = {
    email: "beulah@gmail.com",
    password: "Admin@123",
  };

  // Fill User demo credentials
  const useDemoUser = () => {
    setEmail(demoUser.email);
    setPassword(demoUser.password);
    setError("");
  };

  // Fill Admin demo credentials
  const useDemoAdmin = () => {
    setEmail(demoAdmin.email);
    setPassword(demoAdmin.password);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed. Check your credentials.");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("userName", data.user.name);

        if (data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError("No token received. Please try again.");
      }
    } catch {
      setError("Cannot reach server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@300;400;500;600&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .login-root {
          min-height: 100vh;
          display: flex;
          font-family: 'Outfit', sans-serif;
          background: #0a0500;
          overflow: hidden;
          position: relative;
        }

        .floater {
          position: fixed;
          font-size: 2rem;
          opacity: 0.08;
          animation: floatUp linear infinite;
          pointer-events: none;
          z-index: 0;
          filter: blur(0.5px);
        }

        @keyframes floatUp {
          0% {
            transform: translateY(110vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.08;
          }
          90% {
            opacity: 0.08;
          }
          100% {
            transform: translateY(-10vh) rotate(360deg);
            opacity: 0;
          }
        }

        .left-panel {
          flex: 1.1;
          position: relative;
          overflow: hidden;
          display: none;
        }

        @media (min-width: 900px) {
          .left-panel {
            display: block;
          }
        }

        .left-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.55) saturate(1.3);
        }

        .left-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(10,5,0,0.3) 0%,
            rgba(180,50,0,0.15) 50%,
            rgba(10,5,0,0.7) 100%
          );
        }

        .left-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 48px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 100px;
          padding: 6px 16px;
          font-size: 12px;
          color: rgba(255,255,255,0.8);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 20px;
          width: fit-content;
        }

        .left-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.1;
          margin-bottom: 16px;
          text-shadow: 0 4px 32px rgba(0,0,0,0.5);
        }

        .left-title span {
          color: #ff6b1a;
        }

        .left-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.55);
          line-height: 1.6;
          max-width: 340px;
          margin-bottom: 32px;
        }

        .stats-row {
          display: flex;
          gap: 24px;
        }

        .stat {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          padding: 14px 20px;
        }

        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 700;
          color: #ff6b1a;
        }

        .stat-label {
          font-size: 11px;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 2px;
        }

        .right-panel {
          flex: 0 0 460px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 48px 40px;
          background: #0f0803;
          position: relative;
          z-index: 1;
          overflow-y: auto;
        }

        @media (max-width: 900px) {
          .right-panel {
            flex: 1;
            background: linear-gradient(
              180deg,
              #0a0500 0%,
              #0f0803 100%
            );
          }
        }

        .right-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          opacity: 0.4;
          pointer-events: none;
        }

        .form-wrap {
          width: 100%;
          max-width: 360px;
          position: relative;
          z-index: 1;
          animation: slideIn 0.6s cubic-bezier(0.16,1,0.3,1) both;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo-ring {
          width: 64px;
          height: 64px;
          border-radius: 18px;
          background: linear-gradient(135deg, #ff6b1a, #ff3d00);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin-bottom: 28px;
          box-shadow: 0 8px 32px rgba(255,107,26,0.4);
          animation: pulse 3s ease infinite;
        }

        @keyframes pulse {
          0%,100% {
            box-shadow: 0 8px 32px rgba(255,107,26,0.4);
          }
          50% {
            box-shadow: 0 8px 48px rgba(255,107,26,0.7);
          }
        }

        .form-heading {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 900;
          color: #ffffff;
          margin-bottom: 6px;
          line-height: 1.15;
        }

        .form-sub {
          font-size: 14px;
          color: rgba(255,255,255,0.35);
          margin-bottom: 24px;
        }

        /* Demo accounts */
        .demo-title {
          font-size: 11px;
          font-weight: 500;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 10px;
        }

        .demo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 22px;
        }

        .demo-btn {
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.045);
          border-radius: 12px;
          padding: 12px 10px;
          color: #ffffff;
          cursor: pointer;
          font-family: 'Outfit', sans-serif;
          transition: all 0.25s ease;
          text-align: left;
        }

        .demo-btn:hover {
          background: rgba(255,107,26,0.08);
          border-color: rgba(255,107,26,0.35);
          transform: translateY(-2px);
        }

        .demo-icon {
          font-size: 20px;
          display: block;
          margin-bottom: 5px;
        }

        .demo-name {
          font-size: 13px;
          font-weight: 600;
          display: block;
        }

        .demo-desc {
          font-size: 10px;
          color: rgba(255,255,255,0.35);
          display: block;
          margin-top: 2px;
        }

        .field {
          margin-bottom: 18px;
        }

        .field label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 8px;
          transition: color 0.2s;
        }

        .field.focused label {
          color: #ff6b1a;
        }

        .input-wrap {
          position: relative;
        }

        .input-wrap input {
          width: 100%;
          padding: 14px 16px 14px 46px;
          background: rgba(255,255,255,0.05);
          border: 1.5px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          outline: none;
          transition: all 0.25s ease;
        }

        .input-wrap input::placeholder {
          color: rgba(255,255,255,0.2);
        }

        .input-wrap input:focus {
          background: rgba(255,107,26,0.06);
          border-color: rgba(255,107,26,0.5);
          box-shadow: 0 0 0 4px rgba(255,107,26,0.08);
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 17px;
          pointer-events: none;
          opacity: 0.5;
        }

        .eye-btn {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 16px;
          opacity: 0.4;
          transition: opacity 0.2s;
          padding: 0;
          line-height: 1;
        }

        .eye-btn:hover {
          opacity: 0.8;
        }

        .error-box {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,59,48,0.1);
          border: 1px solid rgba(255,59,48,0.25);
          border-radius: 10px;
          padding: 11px 14px;
          color: #ff6b6b;
          font-size: 13px;
          margin-bottom: 18px;
          animation: shake 0.4s ease;
        }

        @keyframes shake {
          0%,100% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(-6px);
          }
          40% {
            transform: translateX(6px);
          }
          60% {
            transform: translateX(-4px);
          }
          80% {
            transform: translateX(4px);
          }
        }

        .submit-btn {
          width: 100%;
          padding: 15px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(
            135deg,
            #ff6b1a 0%,
            #ff3d00 100%
          );
          color: #ffffff;
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
          margin-top: 8px;
          letter-spacing: 0.02em;
        }

        .submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.15),
            transparent
          );
          opacity: 0;
          transition: opacity 0.25s;
        }

        .submit-btn:hover::after {
          opacity: 1;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(255,107,26,0.45);
        }

        .submit-btn:active {
          transform: translateY(0);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 8px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
          color: rgba(255,255,255,0.15);
          font-size: 12px;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.08);
        }

        .form-footer {
          text-align: center;
          font-size: 13px;
          color: rgba(255,255,255,0.25);
          margin-top: 28px;
        }

        .form-footer span {
          color: #ff6b1a;
          cursor: pointer;
          font-weight: 500;
        }

        .glow-orb {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255,107,26,0.12) 0%,
            transparent 70%
          );
          pointer-events: none;
        }

        .glow-orb.top {
          top: -100px;
          right: -100px;
        }

        .glow-orb.bottom {
          bottom: -100px;
          left: -100px;
        }
      `}</style>

      {/* Floating pizza emojis */}
      {["🍕", "🧀", "🫓", "🍅", "🌶️", "🍕", "🧅", "🫙"].map(
        (emoji, i) => (
          <div
            key={i}
            className="floater"
            style={{
              left: `${8 + i * 12}%`,
              animationDuration: `${12 + i * 3}s`,
              animationDelay: `${i * 2}s`,
              fontSize: `${1.5 + (i % 3) * 0.7}rem`,
            }}
          >
            {emoji}
          </div>
        )
      )}

      <div className="login-root">

        {/* Left Panel */}
        <div className="left-panel">
          <img
            src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900&q=85"
            alt="Pizza"
          />

          <div className="left-overlay" />

          <div className="left-content">
            <div className="badge">
              <span>🍕</span>
              <span>Est. 2024 · Chennai</span>
            </div>

            <h1 className="left-title">
              Crafted with
              <br />
              <span>Fire & Passion</span>
            </h1>

            <p className="left-sub">
              Manage your pizzeria like a pro. Real-time orders,
              inventory, and revenue — all in one place.
            </p>

            <div className="stats-row">
              <div className="stat">
                <div className="stat-num">521</div>
                <div className="stat-label">Weekly Orders</div>
              </div>

              <div className="stat">
                <div className="stat-num">₹4.2L</div>
                <div className="stat-label">Monthly Rev</div>
              </div>

              <div className="stat">
                <div className="stat-num">98%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="right-panel">

          <div className="glow-orb top" />
          <div className="glow-orb bottom" />

          <div className="form-wrap">

            <div className="logo-ring">🍕</div>

            <h2 className="form-heading">
              Welcome back,
              <br />
              Chef.
            </h2>

            <p className="form-sub">
              Sign in to explore PizzaHQ
            </p>

            {/* Demo Login Buttons */}
            <div className="demo-title">
              Quick Demo Access
            </div>

            <div className="demo-grid">

              <button
                type="button"
                className="demo-btn"
                onClick={useDemoUser}
              >
                <span className="demo-icon">👤</span>
                <span className="demo-name">
                  Demo User
                </span>
                <span className="demo-desc">
                  Customer Dashboard
                </span>
              </button>

              <button
                type="button"
                className="demo-btn"
                onClick={useDemoAdmin}
              >
                <span className="demo-icon">👨‍💼</span>
                <span className="demo-name">
                  Demo Admin
                </span>
                <span className="demo-desc">
                  Admin Dashboard
                </span>
              </button>

            </div>

            <div className="divider">
              Or sign in manually
            </div>

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div
                className={`field ${
                  focused === "email" ? "focused" : ""
                }`}
              >
                <label>Email Address</label>

                <div className="input-wrap">
                  <span className="input-icon">✉️</span>

                  <input
                    type="email"
                    placeholder="beulah@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div
                className={`field ${
                  focused === "password" ? "focused" : ""
                }`}
              >
                <label>Password</label>

                <div className="input-wrap">
                  <span className="input-icon">🔒</span>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused(null)}
                    required
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    tabIndex={-1}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="error-box">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Signing in...
                  </>
                ) : (
                  "Sign In →"
                )}
              </button>

            </form>

            <div className="divider">
              PizzaHQ · Online Ordering
            </div>

            <div className="form-footer">
              Not registered?{" "}
              <span onClick={() => navigate("/register")}>
                Create account
              </span>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Login;