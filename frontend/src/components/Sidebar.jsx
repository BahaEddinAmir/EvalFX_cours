
import {
  LayoutDashboard,
  TrendingUp,
  BrainCircuit,
  BarChart3,
  Info,
  ChartNoAxesCombined
} from "lucide-react";

function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    { label: "Overview", page: "overview", icon: LayoutDashboard },
    { label: "Prediction", page: "prediction", icon: TrendingUp },
    { label: "Model Analytics", page: "analytics", icon: BrainCircuit },
    { label: "Performance", page: "performance", icon: BarChart3 },
    { label: "About Project", page: "about", icon: Info }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ChartNoAxesCombined size={23} />
        </div>
        <div>
          <h2>EvalFX</h2>
          <span>ML FORECASTING</span>
        </div>
      </div>

      <div className="sidebar-section">WORKSPACE</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`menu-item ${
                activePage === item.page ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="status-dot"></div>
        <span>Prediction engine ready</span>
      </div>
    </aside>
  );
}

export default Sidebar;
