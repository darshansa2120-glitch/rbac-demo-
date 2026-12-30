const menuItems = [
  {
    key: "dashboard",
    label: "Dashboard",
    roles: ["user", "admin"],
  },
  {
    key: "products",
    label: "Products",
    roles: ["user", "admin"],
  },
  {
    key: "users",
    label: "Manage Users",
    roles: ["admin"],
  },
  {
    key: "reports",
    label: "Reports",
    roles: ["admin"],
  },
];

function Sidebar({ role, activeTab, setActiveTab, onLogout }) {
  const visibleItems = menuItems.filter((item) =>
    item.roles.includes(role)
  );

  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#1E293B",
        color: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "20px" }}>
          RBAC Panel ({role.toUpperCase()})
        </h3>

        {visibleItems.map((item) => (
          <div
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            style={{
              padding: "10px 12px",
              marginBottom: "8px",
              borderRadius: "6px",
              cursor: "pointer",
              background:
                activeTab === item.key
                  ? "#2563EB"
                  : "transparent",
            }}
          >
            {item.label}
          </div>
        ))}
      </div>

      <button
        onClick={onLogout}
        style={{
          padding: "10px",
          background: "#DC2626",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;