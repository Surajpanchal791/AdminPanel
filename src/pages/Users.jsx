
import { useState } from "react";

import {
  Search,
  UsersIcon,
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  Clock,
  X,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
} from "lucide-react";

import "./Users.css";

// Mock users data
const usersData = [
  {
    id: "USR-1001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 9876543210",
    joined: "12 Jan 2026",
    country: "India",
    kyc: "Approved",
    tradingVolume: 1250000,
    totalTrades: 48,

    tradingHistory: [
      {
        id: "TRD-501",
        pair: "BTC/INR",
        type: "Buy",
        amount: "₹50,000",
        date: "20 Oct 2026",
      },
      {
        id: "TRD-502",
        pair: "ETH/INR",
        type: "Sell",
        amount: "₹25,000",
        date: "18 Oct 2026",
      },
    ],

    transactions: [
      {
        id: "TXN-101",
        type: "Deposit",
        amount: "₹75,000",
        date: "21 Oct 2026",
      },
      {
        id: "TXN-102",
        type: "Withdrawal",
        amount: "₹10,000",
        date: "19 Oct 2026",
      },
    ],
  },

  {
    id: "USR-1002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 9876543211",
    joined: "18 Feb 2026",
    country: "India",
    kyc: "Pending",
    tradingVolume: 450000,
    totalTrades: 21,

    tradingHistory: [
      {
        id: "TRD-503",
        pair: "BTC/INR",
        type: "Buy",
        amount: "₹30,000",
        date: "22 Oct 2026",
      },
    ],

    transactions: [
      {
        id: "TXN-103",
        type: "Deposit",
        amount: "₹40,000",
        date: "22 Oct 2026",
      },
    ],
  },

  {
    id: "USR-1003",
    name: "Amit Kumar",
    email: "amit.kumar@gmail.com",
    phone: "+91 9876543212",
    joined: "05 Mar 2026",
    country: "India",
    kyc: "Approved",
    tradingVolume: 890000,
    totalTrades: 35,

    tradingHistory: [
      {
        id: "TRD-504",
        pair: "ETH/INR",
        type: "Buy",
        amount: "₹45,000",
        date: "23 Oct 2026",
      },
    ],

    transactions: [
      {
        id: "TXN-104",
        type: "Withdrawal",
        amount: "₹15,000",
        date: "20 Oct 2026",
      },
    ],
  },

  {
    id: "USR-1004",
    name: "Neha Singh",
    email: "neha.singh@gmail.com",
    phone: "+91 9876543213",
    joined: "14 Apr 2026",
    country: "India",
    kyc: "Rejected",
    tradingVolume: 120000,
    totalTrades: 8,

    tradingHistory: [
      {
        id: "TRD-505",
        pair: "SOL/INR",
        type: "Buy",
        amount: "₹12,000",
        date: "24 Oct 2026",
      },
    ],

    transactions: [
      {
        id: "TXN-105",
        type: "Deposit",
        amount: "₹15,000",
        date: "24 Oct 2026",
      },
    ],
  },

  {
    id: "USR-1005",
    name: "Vikram Patel",
    email: "vikram.patel@gmail.com",
    phone: "+91 9876543214",
    joined: "09 May 2026",
    country: "India",
    kyc: "Approved",
    tradingVolume: 2100000,
    totalTrades: 76,

    tradingHistory: [
      {
        id: "TRD-506",
        pair: "BTC/INR",
        type: "Sell",
        amount: "₹80,000",
        date: "25 Oct 2026",
      },
    ],

    transactions: [
      {
        id: "TXN-106",
        type: "Deposit",
        amount: "₹1,00,000",
        date: "25 Oct 2026",
      },
    ],
  },
];

// Reusable KYC badge
function KycBadge({ status }) {
  return (
    <span className={`kyc-badge ${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

// Main Users component
function Users() {
  const [search, setSearch] = useState("");
  const [kycFilter, setKycFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeTab, setActiveTab] = useState("trading");

  // Search and filter users
  const filteredUsers = usersData.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      user.id.toLowerCase().includes(searchText) ||
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText) ||
      user.phone.includes(searchText);

    const matchesKyc =
      kycFilter === "All" || user.kyc === kycFilter;

    return matchesSearch && matchesKyc;
  });

  return (
    <div className="users-page">

      {/* Page heading */}
      <div className="users-heading">
        <div>
          <h1>Users</h1>
          <p>Manage users and view their exchange activity.</p>
        </div>
      </div>
      {/* Summary cards */}
      <div className="user-stats-grid">

        <div className="user-stat-card">
          <div className="user-stat-icon blue">
            <UsersIcon size={22} />
          </div>
          <p>Total Users</p>
          <h2>{usersData.length}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon green">
            <ShieldCheck size={22} />
          </div>
          <p>KYC Approved</p>
          <h2>
            {usersData.filter((u) => u.kyc === "Approved").length}
          </h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon orange">
            <Clock size={22} />
          </div>
          <p>KYC Pending</p>
          <h2>
            {usersData.filter((u) => u.kyc === "Pending").length}
          </h2>
        </div>

      </div>

      {/* Users table panel */}
      <section className="users-panel">

        <div className="users-toolbar">
          <div>
            <h2>All Users</h2>
            <p>Search and view registered exchange users.</p>
          </div>

          <span className="users-count">
            {filteredUsers.length} users found
          </span>
        </div>

        {/* Search and filters */}
        <div className="users-filters">

          <div className="user-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by ID, name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={kycFilter}
            onChange={(e) => setKycFilter(e.target.value)}
          >
            <option value="All">All KYC Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        {/* Users table */}
        <div className="users-table-wrapper">
          <table className="users-table">

            <thead>
              <tr>
                <th>User</th>
                <th>User ID</th>
                <th>Phone</th>
                <th>KYC Status</th>
                <th>Joined Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>

                  <td>
                    <div className="user-name-cell">
                      <div className="user-avatar">
                        {user.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{user.id}</td>
                  <td>{user.phone}</td>

                  <td>
                    <KycBadge status={user.kyc} />
                  </td>

                  <td>{user.joined}</td>

                  <td>
                    <button
                      className="view-user-btn"
                      onClick={() => {
                        setSelectedUser(user);
                        setActiveTab("trading");
                      }}
                    >
                      View Details
                      <ArrowUpRight size={15} />
                    </button>
                  </td>

                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="no-users">
                    No users found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

      </section>

      {/* Selected user profile */}
      {selectedUser && (
        <section className="user-profile-panel">

          <div className="profile-heading">
            <div>
              <h2>User Profile</h2>
              <p>Detailed information about the selected user.</p>
            </div>

            <button
              className="close-profile-btn"
              onClick={() => setSelectedUser(null)}
              aria-label="Close user profile"
            >
              <X size={20} />
            </button>
          </div>

          {/* Profile information */}
          <div className="profile-info">

            <div className="profile-user">
              <div className="profile-avatar">
                {selectedUser.name.charAt(0)}
              </div>

              <div>
                <h3>{selectedUser.name}</h3>
                <p>{selectedUser.id}</p>
              </div>
            </div>

            <KycBadge status={selectedUser.kyc} />

          </div>

          {/* Account information */}
          <h3 className="profile-section-title">
            Personal Information
          </h3>

          <div className="profile-details-grid">

            <div className="profile-detail">
              <Mail size={18} />
              <div>
                <span>Email Address</span>
                <strong>{selectedUser.email}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <UserRound size={18} />
              <div>
                <span>Phone Number</span>
                <strong>{selectedUser.phone}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <CalendarDays size={18} />
              <div>
                <span>Registration Date</span>
                <strong>{selectedUser.joined}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <ArrowLeftRight size={18} />
              <div>
                <span>Country</span>
                <strong>{selectedUser.country}</strong>
              </div>
            </div>

          </div>

          {/* KYC information */}
          <h3 className="profile-section-title">
            KYC Information
          </h3>

          <div className="kyc-information">
            <div>
              <ShieldCheck size={20} />
              <span>KYC Verification</span>
            </div>

            <KycBadge status={selectedUser.kyc} />
          </div>

          {/* Trading summary */}
          <h3 className="profile-section-title">
            Trading Summary
          </h3>

          <div className="trading-summary">
            <div>
              <span>Total Trading Volume</span>
              <h3>
                ₹{selectedUser.tradingVolume.toLocaleString("en-IN")}
              </h3>
            </div>

            <div>
              <span>Total Trades</span>
              <h3>{selectedUser.totalTrades}</h3>
            </div>
          </div>

          {/* History tabs */}
          <div className="history-tabs">

            <button
              className={activeTab === "trading" ? "active" : ""}
              onClick={() => setActiveTab("trading")}
            >
              Trading History
            </button>

            <button
              className={activeTab === "transactions" ? "active" : ""}
              onClick={() => setActiveTab("transactions")}
            >
              Transaction History
            </button>

          </div>

          {/* Trading history */}
          {activeTab === "trading" && (
            <div className="history-list">

              {selectedUser.tradingHistory.map((trade) => (
                <div className="history-row" key={trade.id}>

                  <div className="history-icon">
                    <ArrowLeftRight size={19} />
                  </div>

                  <div className="history-info">
                    <strong>{trade.pair}</strong>
                    <span>{trade.id} · {trade.date}</span>
                  </div>

                  <div className="history-amount">
                    <strong>{trade.amount}</strong>
                    <span>{trade.type}</span>
                  </div>

                </div>
              ))}

              {selectedUser.tradingHistory.length === 0 && (
                <p className="empty-history">No trading history found.</p>
              )}

            </div>
          )}

          {/* Transaction history */}
          {activeTab === "transactions" && (
            <div className="history-list">

              {selectedUser.transactions.map((transaction) => (
                <div className="history-row" key={transaction.id}>

                  <div className="history-icon">
                    {transaction.type === "Deposit" ? (
                      <ArrowDownLeft size={19} />
                    ) : (
                      <ArrowUpRight size={19} />
                    )}
                  </div>

                  <div className="history-info">
                    <strong>{transaction.type}</strong>
                    <span>{transaction.id} · {transaction.date}</span>
                  </div>

                  <div className="history-amount">
                    <strong>{transaction.amount}</strong>
                    <span>{transaction.type}</span>
                  </div>

                </div>
              ))}

              {selectedUser.transactions.length === 0 && (
                <p className="empty-history">
                  No transaction history found.
                </p>
              )}

            </div>
          )}

        </section>
      )}

    </div>
  );
}

export default Users;
