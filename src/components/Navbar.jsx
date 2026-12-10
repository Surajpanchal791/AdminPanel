
import { useLocation } from "react-router-dom";
import {Bell,ShieldUser,Menu} from "lucide-react";

function Navbar({ onMenuClick }) {
  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/users": " Users Details",
    "/kyc": "KYC",
    "/transactions/deposits": "Deposits",
    "/transactions/withdrawals": "Withdrawals",
    "/trading/orders": "Orders",
    "/trading/trades": "Trades",
    "/trading/pairs": "Trading Pairs",
    "/assets/cryptocurrencies": "Cryptocurrencies",
    "/assets/networks": "Networks",
    "/fees": "Fees",
    "/risk": "Risk Monitoring",
    "/reports": "Reports",
    "/notifications": "Notifications",
    "/admin-management": "Admin Management",
    "/audit-logs": "Audit Logs",
    "/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "Page Not Found";

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={22} className="menu-icon" />
        </button>

        <div>
          <h3>{title}</h3>
          <p>Crypto Exchange Administration</p>
        </div>
      </div>

      <div className="navbar-right">
        <button className="notification-button">
          <Bell size={22} className="notification-icon" /> Notifications
        </button>
        <button className="profile-button">
          <ShieldUser size={22} className="profile-icon" /> Super Admin
        </button>

      </div>
    </header>
  );
}

export default Navbar;
