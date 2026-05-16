const NAV_ITEMS = [
  { id: "pupils",    icon: "👥", label: "Pupils" },
  { id: "log",       icon: "＋", label: "Log session" },
  { id: "group",     icon: "📊", label: "Group view" },
];

export default function Nav({ view, setView }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">
          <span className="logo-activ">activ</span>
          <span className="logo-8">8</span>
          <span className="logo-tion">tion</span>
        </div>
        <div className="logo-sub">Power of 8 Tracker</div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-item ${view === item.id ? "active" : ""}`}
            onClick={() => setView(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="footer-term">Summer 1 · 2025</div>
        <div className="footer-org">Medway cohort</div>
      </div>
    </aside>
  );
}
