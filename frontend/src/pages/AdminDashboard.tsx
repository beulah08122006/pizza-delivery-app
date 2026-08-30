import React, { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AdminCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  accent: string;
  trend?: string;
  trendUp?: boolean;
}

interface Order {
  id: string;
  customer: string;
  items: string;
  total: string;
  status: "Delivered" | "Preparing" | "Out for Delivery" | "Cancelled";
  time: string;
}

interface TrendingPizza {
  name: string;
  orders: number;
  revenue: string;
  image: string;
  tag: string;
}

// ─── Inline AdminCard (self-contained, works even if AdminCard.tsx is broken) ─

const AdminCard: React.FC<AdminCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  accent,
  trend,
  trendUp,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "rgba(255,255,255,0.07)"
          : "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? accent + "60" : "rgba(255,255,255,0.08)"}`,
        borderRadius: "20px",
        padding: "28px 24px",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        cursor: "default",
        boxShadow: hovered
          ? `0 8px 32px ${accent}22`
          : "0 2px 8px rgba(0,0,0,0.3)",
      }}
    >
      {/* Glow blob */}
      <div
        style={{
          position: "absolute",
          top: "-30px",
          right: "-30px",
          width: "100px",
          height: "100px",
          background: accent,
          borderRadius: "50%",
          opacity: hovered ? 0.18 : 0.1,
          filter: "blur(30px)",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Icon badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: accent + "22",
          border: `1px solid ${accent}44`,
          fontSize: "22px",
          marginBottom: "16px",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          fontSize: "13px",
          color: "rgba(255,255,255,0.45)",
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "6px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "32px",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          color: "#ffffff",
          lineHeight: 1.1,
          marginBottom: "8px",
        }}
      >
        {value}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        {trend && (
          <span
            style={{
              color: trendUp ? "#4ade80" : "#f87171",
              fontWeight: 600,
            }}
          >
            {trendUp ? "▲" : "▼"} {trend}
          </span>
        )}
        {subtitle && (
          <span style={{ color: "rgba(255,255,255,0.35)" }}>{subtitle}</span>
        )}
      </div>
    </div>
  );
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const summaryCards: AdminCardProps[] = [
  {
    title: "Orders Today",
    value: 84,
    subtitle: "vs 71 yesterday",
    trend: "18%",
    trendUp: true,
    icon: "📦",
    accent: "#f97316",
  },
  {
    title: "Weekly Orders",
    value: 521,
    subtitle: "this week",
    trend: "9%",
    trendUp: true,
    icon: "📅",
    accent: "#a78bfa",
  },
  {
    title: "Revenue Today",
    value: "₹18,340",
    subtitle: "avg ₹218/order",
    trend: "12%",
    trendUp: true,
    icon: "💰",
    accent: "#34d399",
  },
  {
    title: "Monthly Revenue",
    value: "₹4.2L",
    subtitle: "April 2025",
    trend: "3%",
    trendUp: false,
    icon: "📈",
    accent: "#f472b6",
  },
];

const stockData = [
  { label: "Dough Balls", value: 340, max: 500, color: "#f97316" },
  { label: "Mozzarella (kg)", value: 28, max: 50, color: "#a78bfa" },
  { label: "Pepperoni (kg)", value: 12, max: 30, color: "#f472b6" },
  { label: "Tomato Sauce (L)", value: 45, max: 60, color: "#34d399" },
  { label: "Bell Peppers", value: 80, max: 120, color: "#fbbf24" },
];

const trendingPizzas: TrendingPizza[] = [
  {
    name: "Margherita Classic",
    orders: 142,
    revenue: "₹28,400",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80",
    tag: "🔥 Hot",
  },
  {
    name: "BBQ Chicken Feast",
    orders: 118,
    revenue: "₹35,400",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80",
    tag: "⭐ Top",
  },
  {
    name: "Veggie Supreme",
    orders: 97,
    revenue: "₹19,400",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80",
    tag: "🌿 Veg",
  },
  {
    name: "Pepperoni Storm",
    orders: 86,
    revenue: "₹25,800",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&q=80",
    tag: "🌶 Spicy",
  },
];

const recentOrders: Order[] = [
  {
    id: "#PZ-7821",
    customer: "Arjun Mehta",
    items: "2× Margherita, 1× Garlic Bread",
    total: "₹640",
    status: "Delivered",
    time: "12 mins ago",
  },
  {
    id: "#PZ-7820",
    customer: "Priya Sharma",
    items: "1× BBQ Chicken, 2× Coke",
    total: "₹480",
    status: "Out for Delivery",
    time: "28 mins ago",
  },
  {
    id: "#PZ-7819",
    customer: "Rohit Nair",
    items: "3× Pepperoni Storm",
    total: "₹900",
    status: "Preparing",
    time: "41 mins ago",
  },
  {
    id: "#PZ-7818",
    customer: "Sneha Iyer",
    items: "1× Veggie Supreme, 1× Tiramisu",
    total: "₹520",
    status: "Delivered",
    time: "1 hr ago",
  },
  {
    id: "#PZ-7817",
    customer: "Kabir Patel",
    items: "2× BBQ Chicken, 1× Brownie",
    total: "₹820",
    status: "Cancelled",
    time: "1.5 hrs ago",
  },
  {
    id: "#PZ-7816",
    customer: "Aisha Khan",
    items: "1× Margherita, 2× Lemon Soda",
    total: "₹380",
    status: "Delivered",
    time: "2 hrs ago",
  },
];

const statusConfig: Record<Order["status"], { color: string; bg: string; dot: string }> = {
  Delivered: { color: "#4ade80", bg: "#4ade8018", dot: "#4ade80" },
  Preparing: { color: "#fbbf24", bg: "#fbbf2418", dot: "#fbbf24" },
  "Out for Delivery": { color: "#60a5fa", bg: "#60a5fa18", dot: "#60a5fa" },
  Cancelled: { color: "#f87171", bg: "#f8717118", dot: "#f87171" },
};

// ─── Main Component ───────────────────────────────────────────────────────────

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "delivered">(
    "all"
  );

  const filteredOrders = recentOrders.filter((o) => {
    if (activeTab === "pending")
      return o.status === "Preparing" || o.status === "Out for Delivery";
    if (activeTab === "delivered") return o.status === "Delivered";
    return true;
  });

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .admin-wrap {
          min-height: 100vh;
          background: #0d0d12;
          background-image:
            radial-gradient(ellipse 80% 50% at 20% 0%, rgba(249,115,22,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(167,139,250,0.1) 0%, transparent 60%);
          font-family: 'DM Sans', sans-serif;
          color: #ffffff;
          padding: 32px 40px;
        }

        @media (max-width: 900px) {
          .admin-wrap { padding: 20px 16px; }
          .cards-grid { grid-template-columns: 1fr 1fr !important; }
          .trending-grid { grid-template-columns: 1fr 1fr !important; }
        }

        @media (max-width: 600px) {
          .cards-grid { grid-template-columns: 1fr !important; }
          .trending-grid { grid-template-columns: 1fr !important; }
          .table-scroll { overflow-x: auto; }
        }

        .section-label {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          margin-bottom: 6px;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 20px;
        }

        .tab-btn {
          padding: 6px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent;
          color: rgba(255,255,255,0.45);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .tab-btn:hover {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.8);
        }
        .tab-btn.active {
          background: rgba(249,115,22,0.2);
          border-color: rgba(249,115,22,0.5);
          color: #f97316;
        }

        .trend-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.25s ease;
        }
        .trend-card:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(249,115,22,0.3);
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.4);
        }

        .order-row {
          display: grid;
          grid-template-columns: 100px 140px 1fr 90px 150px 80px;
          gap: 12px;
          align-items: center;
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: background 0.15s ease;
          font-size: 14px;
        }
        .order-row:last-child { border-bottom: none; }
        .order-row:hover { background: rgba(255,255,255,0.03); }

        .order-header {
          display: grid;
          grid-template-columns: 100px 140px 1fr 90px 150px 80px;
          gap: 12px;
          padding: 10px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          font-weight: 500;
        }

        .bar-track {
          width: 100%;
          height: 6px;
          background: rgba(255,255,255,0.07);
          border-radius: 4px;
          overflow: hidden;
        }
        .bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 1s ease;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 6px;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .fade-in {
          animation: fadeUp 0.5s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="admin-wrap">
        {/* ── Header ── */}
        <div
          className="fade-in"
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
              <span style={{ fontSize: "32px" }}>🍕</span>
              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "30px",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fbbf24 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                PizzaHQ Admin
              </h1>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "14px",
                paddingLeft: "44px",
              }}
            >
              Friday, 20 March 2026 — Good morning, Admin 👋
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: "10px",
                background: "rgba(249,115,22,0.15)",
                border: "1px solid rgba(249,115,22,0.3)",
                color: "#f97316",
                fontSize: "13px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  background: "#4ade80",
                  borderRadius: "50%",
                  display: "inline-block",
                  boxShadow: "0 0 6px #4ade80",
                }}
              />
              Live: 7 Active Orders
            </div>
          </div>
        </div>

        {/* ── Summary Cards ── */}
        <div
          className="cards-grid fade-in"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "36px",
            animationDelay: "0.05s",
          }}
        >
          {summaryCards.map((card, i) => (
            <AdminCard key={i} {...card} />
          ))}
        </div>

        {/* ── Stock + Trending row ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "340px 1fr",
            gap: "20px",
            marginBottom: "36px",
            alignItems: "start",
          }}
        >
          {/* Stock Levels */}
          <div
            className="fade-in"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "20px",
              padding: "24px",
              animationDelay: "0.1s",
            }}
          >
            <div className="section-label">Inventory</div>
            <div className="section-title" style={{ fontSize: "18px", marginBottom: "24px" }}>
              Stock Levels
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {stockData.map((item, i) => (
                <div key={i}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <span style={{ color: "rgba(255,255,255,0.7)" }}>
                      {item.label}
                    </span>
                    <span
                      style={{
                        color:
                          item.value / item.max < 0.3
                            ? "#f87171"
                            : item.value / item.max < 0.6
                            ? "#fbbf24"
                            : "#4ade80",
                        fontWeight: 600,
                      }}
                    >
                      {item.value}/{item.max}
                      {item.value / item.max < 0.3 && " ⚠️"}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${(item.value / item.max) * 100}%`,
                        background: item.color,
                        opacity: 0.85,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Pizzas */}
          <div
            className="fade-in"
            style={{ animationDelay: "0.12s" }}
          >
            <div className="section-label">This Week</div>
            <div className="section-title" style={{ fontSize: "18px" }}>
              Trending Pizzas 🔥
            </div>

            <div
              className="trending-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "14px",
              }}
            >
              {trendingPizzas.map((pizza, i) => (
                <div key={i} className="trend-card">
                  <div
                    style={{
                      width: "100%",
                      height: "110px",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "8px",
                        left: "8px",
                        background: "rgba(0,0,0,0.7)",
                        backdropFilter: "blur(6px)",
                        borderRadius: "6px",
                        padding: "3px 8px",
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#fbbf24",
                        border: "1px solid rgba(251,191,36,0.3)",
                      }}
                    >
                      {pizza.tag}
                    </div>
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#ffffff",
                        marginBottom: "6px",
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {pizza.name}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "12px",
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      <span>📦 {pizza.orders} orders</span>
                      <span style={{ color: "#4ade80", fontWeight: 600 }}>
                        {pizza.revenue}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Recent Orders ── */}
        <div
          className="fade-in"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            overflow: "hidden",
            animationDelay: "0.18s",
          }}
        >
          {/* Table header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 24px 16px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div>
              <div className="section-label">Live Feed</div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#ffffff",
                }}
              >
                Recent Orders
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              {(["all", "pending", "delivered"] as const).map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="table-scroll">
            <div className="order-header">
              <span>Order ID</span>
              <span>Customer</span>
              <span>Items</span>
              <span>Total</span>
              <span>Status</span>
              <span>Time</span>
            </div>

            {filteredOrders.length === 0 ? (
              <div
                style={{
                  padding: "40px",
                  textAlign: "center",
                  color: "rgba(255,255,255,0.3)",
                  fontSize: "14px",
                }}
              >
                No orders found for this filter.
              </div>
            ) : (
              filteredOrders.map((order, i) => {
                const cfg = statusConfig[order.status];
                return (
                  <div key={i} className="order-row">
                    {/* ID */}
                    <span
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        color: "#f97316",
                        fontWeight: 600,
                        fontSize: "13px",
                      }}
                    >
                      {order.id}
                    </span>

                    {/* Customer */}
                    <span
                      style={{
                        color: "rgba(255,255,255,0.85)",
                        fontWeight: 500,
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          background: "linear-gradient(135deg, #f97316, #a78bfa)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {order.customer.split(" ").map((n) => n[0]).join("")}
                      </span>
                      {order.customer}
                    </span>

                    {/* Items */}
                    <span
                      style={{
                        color: "rgba(255,255,255,0.5)",
                        fontSize: "13px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.items}
                    </span>

                    {/* Total */}
                    <span
                      style={{
                        color: "#ffffff",
                        fontWeight: 600,
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {order.total}
                    </span>

                    {/* Status badge */}
                    <span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "4px 10px",
                          borderRadius: "8px",
                          background: cfg.bg,
                          color: cfg.color,
                          fontSize: "12px",
                          fontWeight: 600,
                          border: `1px solid ${cfg.color}30`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span
                          className="pulse-dot"
                          style={{ background: cfg.dot }}
                        />
                        {order.status}
                      </span>
                    </span>

                    {/* Time */}
                    <span
                      style={{
                        color: "rgba(255,255,255,0.3)",
                        fontSize: "12px",
                      }}
                    >
                      {order.time}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "14px 24px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "13px",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            <span>
              Showing {filteredOrders.length} of {recentOrders.length} orders
            </span>
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "#f97316",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              View all orders →
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;