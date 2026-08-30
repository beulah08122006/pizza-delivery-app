interface AdminCardProps {
  title: string;
  value: string;
  icon?: string;        // optional image/icon
  bgColor?: string;     // ✅ NEW (optional background)
}

function AdminCard({ title, value, icon, bgColor }: AdminCardProps) {
  return (
    <div
      style={{
        padding: "20px",
        minWidth: "200px",
        borderRadius: "12px",
        background: bgColor || "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        gap: "15px",
      }}
    >
      {/* ICON / IMAGE */}
      {icon && (
        <img
          src={icon}
          alt={title}
          style={{
            width: "48px",
            height: "48px",
            objectFit: "contain",
          }}
        />
      )}

      {/* TEXT */}
      <div>
        <h4 style={{ margin: 0, color: "#666", fontSize: "14px" }}>
          {title}
        </h4>
        <h2 style={{ margin: 0 }}>{value}</h2>
      </div>
    </div>
  );
}

export default AdminCard;
