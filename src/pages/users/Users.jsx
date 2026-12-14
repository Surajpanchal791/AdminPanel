import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Users as UsersIcon,
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  ShieldAlert,
  Clock,
  X,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  RefreshCw,
  Layers,
  Hash,
} from "lucide-react";

import "./Users.css";

const USERS_API = "https://sudo.platinx.exchange/v1/admin/users";

export async function fetchUsers({
  page = 1,
  limit = 20,
  search = "",
  kyc_status = "",
  status = "",
} = {}) {
  const token = sessionStorage.getItem("accessToken");

  if (!token) {
    throw new Error("Authentication token not found. Please log in.");
  }

  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search.trim()) params.append("search", search.trim());
  if (kyc_status !== "") params.append("kyc_status", kyc_status);
  if (status) params.append("status", status);

  const response = await fetch(`${USERS_API}?${params.toString()}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch users");
  }

  return result;
}

function formatDateTime(isoString) {
  if (!isoString) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoString));
}

function KycBadge({ verified }) {
  return (
    <span className={`kyc-badge ${verified ? "approved" : "pending"}`}>
      {verified ? "Verified" : "Unverified"}
    </span>
  );
}

function AccountStatusBadge({ status }) {
  const normalized = (status || "UNKNOWN").toUpperCase();
  const variant =
    normalized === "ACTIVE"
      ? "approved"
      : normalized === "DORMANT"
      ? "pending"
      : "rejected";

  return <span className={`kyc-badge ${variant}`}>{normalized}</span>;
}

function VerificationPill({ verified, label }) {
  return (
    <span
      className={`verification-pill ${verified ? "verified" : "unverified"}`}
    >
      {verified ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
      {label}
    </span>
  );
}

function Users() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 20;

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [kycFilter, setKycFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchUsers({
        page,
        limit,
        search: debouncedSearch,
        kyc_status: kycFilter,
        status: statusFilter,
      });

      const rows = result?.data?.rows || result?.rows || [];
      const total = result?.data?.total ?? rows.length;

      setUsers(rows);
      setTotalUsers(total);
    } catch (err) {
      setError(err.message || "Unable to load users.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, kycFilter, statusFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const totalPages = Math.max(1, Math.ceil(totalUsers / limit));
  const verifiedCount = users.filter((u) => u.kyc_status).length;
  const unverifiedCount = users.filter((u) => !u.kyc_status).length;

  return (
    <div className="users-page">
      {/* Page heading */}
      <div className="users-heading">
        <div>
          <h1>Users</h1>
          <p>Manage registered exchange users, verification, and linked accounts.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={loadUsers}
          disabled={loading}
          title="Refresh users"
        >
          <RefreshCw size={15} className={loading ? "spin" : ""} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* Summary cards */}
      <div className="user-stats-grid">
        <div className="user-stat-card">
          <div className="user-stat-icon blue">
            <UsersIcon size={22} />
          </div>
          <p>Total Matching Users</p>
          <h2>{totalUsers}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon green">
            <ShieldCheck size={22} />
          </div>
          <p>KYC Verified (Page)</p>
          <h2>{verifiedCount}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon orange">
            <Clock size={22} />
          </div>
          <p>KYC Unverified (Page)</p>
          <h2>{unverifiedCount}</h2>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="users-error-banner">
          <span>{error}</span>
          <button className="retry-btn" onClick={loadUsers}>
            Retry
          </button>
        </div>
      )}

      {/* Users table panel */}
      <section className="users-panel">
        <div className="users-toolbar">
          <div>
            <h2>All Users</h2>
            <p>Search by email or phone number and filter by KYC or account status.</p>
          </div>

          <span className="users-count">
            Showing {users.length} of {totalUsers} users
          </span>
        </div>

        {/* Search and API query filters */}
        <div className="users-filters">
          <div className="user-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by email or phone number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={kycFilter}
            onChange={(e) => {
              setKycFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All KYC Status</option>
            <option value="true">KYC Verified</option>
            <option value="false">KYC Unverified</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Account Status</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="SUSPENDED">SUSPENDED</option>
            <option value="DORMANT">DORMANT</option>
            <option value="DELETED">DELETED</option>
            <option value="BANNED">BANNED</option>
          </select>
        </div>

        {/* Users table */}
        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>User Contact</th>
                <th>User ID</th>
                <th>Linked Accounts</th>
                <th>KYC Status</th>
                <th>Account Status</th>
                <th>Joined Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="no-users">
                    Fetching users from server...
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const primaryContact =
                    user.email || user.phone_number || "Unknown User";
                  const avatarChar = user.email
                    ? user.email.charAt(0).toUpperCase()
                    : null;

                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="user-name-cell">
                          <div className="user-avatar">
                            {avatarChar || <UserRound size={17} />}
                          </div>

                          <div>
                            <strong>{primaryContact}</strong>
                            <div className="user-contact-meta">
                              <VerificationPill
                                verified={user.phone_verified}
                                label={
                                  user.phone_number
                                    ? `Phone (${user.phone_number})`
                                    : "No Phone"
                                }
                              />
                              <VerificationPill
                                verified={user.email_verified}
                                label={user.email ? "Email" : "No Email"}
                              />
                            </div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="user-uuid-cell" title={user.id}>
                          <span>{user.id.slice(0, 8)}...</span>
                          <button
                            type="button"
                            className="copy-id-btn"
                            onClick={() => handleCopyId(user.id)}
                            title="Copy full UUID"
                          >
                            {copiedId === user.id ? (
                              <Check size={14} color="#16a34a" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </button>
                        </div>
                      </td>

                      <td>
                        <div className="linked-accounts-cell">
                          <span
                            className={`account-chip ${
                              user.spot_account_linked ? "linked" : "unlinked"
                            }`}
                          >
                            {user.spot_account_linked ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              <XCircle size={12} />
                            )}
                            Spot
                          </span>
                          <span
                            className={`account-chip ${
                              user.futures_account_linked
                                ? "linked"
                                : "unlinked"
                            }`}
                          >
                            {user.futures_account_linked ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              <XCircle size={12} />
                            )}
                            Futures
                          </span>
                        </div>
                      </td>

                      <td>
                        <KycBadge verified={user.kyc_status} />
                      </td>

                      <td>
                        <AccountStatusBadge status={user.status} />
                      </td>

                      <td>{formatDateTime(user.created_at)}</td>

                      <td>
                        <button
                          className="view-user-btn"
                          onClick={() => setSelectedUser(user)}
                        >
                          View Details
                          <ArrowUpRight size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}

              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-users">
                    No users found matching the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="users-pagination">
          <span className="pagination-info">
            Page {page} of {totalPages}
          </span>

          <div className="pagination-controls">
            <button
              className="pagination-btn"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              className="pagination-btn"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Selected user profile panel */}
      {selectedUser && (
        <section className="user-profile-panel">
          <div className="profile-heading">
            <div>
              <h2>User Profile</h2>
              <p>Complete account, verification, and exchange wallet status.</p>
            </div>

            <button
              className="close-profile-btn"
              onClick={() => setSelectedUser(null)}
              aria-label="Close user profile"
            >
              <X size={20} />
            </button>
          </div>

          {/* Profile header */}
          <div className="profile-info">
            <div className="profile-user">
              <div className="profile-avatar">
                {selectedUser.email ? (
                  selectedUser.email.charAt(0).toUpperCase()
                ) : (
                  <UserRound size={22} />
                )}
              </div>

              <div>
                <h3>
                  {selectedUser.email ||
                    selectedUser.phone_number ||
                    "Exchange User"}
                </h3>
                <p className="profile-uuid">{selectedUser.id}</p>
              </div>
            </div>

            <div className="profile-badges">
              <AccountStatusBadge status={selectedUser.status} />
              <KycBadge verified={selectedUser.kyc_status} />
            </div>
          </div>

          {/* Contact & Verification Information */}
          <h3 className="profile-section-title">Contact & Verification</h3>

          <div className="profile-details-grid">
            <div className="profile-detail">
              <Mail size={18} />
              <div>
                <span className="profile-detail-label">Email Address</span>
                <strong>{selectedUser.email || "Not provided"}</strong>
                <div className="detail-verification">
                  <VerificationPill
                    verified={selectedUser.email_verified}
                    label={
                      selectedUser.email_verified
                        ? "Email Verified"
                        : "Email Unverified"
                    }
                  />
                </div>
              </div>
            </div>

            <div className="profile-detail">
              <Phone size={18} />
              <div>
                <span className="profile-detail-label">Phone Number</span>
                <strong>{selectedUser.phone_number || "Not provided"}</strong>
                <div className="detail-verification">
                  <VerificationPill
                    verified={selectedUser.phone_verified}
                    label={
                      selectedUser.phone_verified
                        ? "Phone Verified"
                        : "Phone Unverified"
                    }
                  />
                </div>
              </div>
            </div>

            <div className="profile-detail">
              <Hash size={18} />
              <div>
                <span className="profile-detail-label">Legacy User ID</span>
                <strong>{selectedUser.legacy_user_id || "None (Native)"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <ShieldAlert size={18} />
              <div>
                <span className="profile-detail-label">KYC Verification</span>
                <strong>
                  {selectedUser.kyc_status
                    ? "Completed (True)"
                    : "Pending (False)"}
                </strong>
              </div>
            </div>
          </div>

          {/* Linked Exchange Accounts */}
          <h3 className="profile-section-title">Linked Exchange Accounts</h3>

          <div className="trading-summary">
            <div
              className={`linked-account-card ${
                selectedUser.spot_account_linked ? "linked" : "unlinked"
              }`}
            >
              <span>Spot Account</span>
              <h3>
                <Layers size={18} />
                {selectedUser.spot_account_linked ? "Linked" : "Not Linked"}
              </h3>
            </div>

            <div
              className={`linked-account-card ${
                selectedUser.futures_account_linked ? "linked" : "unlinked"
              }`}
            >
              <span>Futures Account</span>
              <h3>
                <Layers size={18} />
                {selectedUser.futures_account_linked ? "Linked" : "Not Linked"}
              </h3>
            </div>
          </div>

          {/* Timestamps & Lifecycle */}
          <h3 className="profile-section-title">Account Timestamps</h3>

          <div className="profile-timestamps-grid">
            <div className="profile-detail">
              <CalendarDays size={18} />
              <div>
                <span className="profile-detail-label">Created At</span>
                <strong>{formatDateTime(selectedUser.created_at)}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <Clock size={18} />
              <div>
                <span className="profile-detail-label">Last Updated</span>
                <strong>{formatDateTime(selectedUser.updated_at)}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <XCircle size={18} />
              <div>
                <span className="profile-detail-label">Deleted At</span>
                <strong>
                  {selectedUser.deleted_at
                    ? formatDateTime(selectedUser.deleted_at)
                    : "Active (Not Deleted)"}
                </strong>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Users;