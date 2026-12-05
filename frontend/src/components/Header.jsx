
import { Bell, Search, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header className="top-header">
      <div className="header-title">
        <span>FOREX ANALYTICS</span>
        <h1>Market Overview</h1>
      </div>

      <div className="header-actions">
        <div className="market-status">
          <span className="status-dot"></span>
          EUR/USD
          <ChevronDown size={15} />
        </div>

        <button className="icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="profile">
          <div className="profile-avatar">BA</div>
          <div className="profile-info">
            <strong>Project User</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
