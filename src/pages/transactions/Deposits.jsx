import { useState, useEffect, useCallback } from "react";
import {
  Search,
  ArrowDownLeft,
  CheckCircle2,
  Clock,
  XCircle,
  X,
  ArrowUpRight,
  Copy,
  Check,
  RefreshCw,
  Landmark,
  Receipt,
  UserRound,
  CalendarDays,
  AlertCircle,
  Wallet,
  CreditCard,
} from "lucide-react";

import "./Deposits.css";

const BASE_URL = import.meta.env.VITE_API_BASE_URL ;
const DEPOSITS_API = `${BASE_URL}/deposits`;

export async function fetchDeposits({
  page = 1,
  limit = 20,
  search = "",
  status = "",
  payment_method = "",
} = {}) {
  const token = sessionStorage.getItem("accessToken");

  if (!token) {
    throw new Error("No access token found. Please log in.");
  }

  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search.trim()) params.append("search", search.trim());
  if (status) params.append("status", status);
  if (payment_method) params.append("payment_method", payment_method);

  const response = await fetch(`${DEPOSITS_API}?${params.toString()}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch deposits.");
  }

  return result;
}

// Format INR numeric strings safely
function formatINR(value) {
  const num = Number(value || 0);
  if (Number.isNaN(num)) return "₹0.00";
  return `₹${num.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// Format ISO timestamps into readable IST date/time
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

// Reusable Deposit Status badge
function DepositStatusBadge({ status }) {
  const normalized = (status || "UNKNOWN").toUpperCase();
  const variant =
    normalized === "SUCCESS" || normalized === "COMPLETED"
      ? "approved"
      : normalized === "PENDING" || normalized === "PROCESSING"
      ? "pending"
      : "rejected";

  return <span className={`deposit-badge ${variant}`}>{normalized}</span>;
}

function Deposits() {
  const [deposits, setDeposits] = useState([]);
  const [totalDeposits, setTotalDeposits] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 20;

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [methodFilter, setMethodFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDeposit, setSelectedDeposit] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const loadDeposits = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchDeposits({
        page,
        limit,
        search: debouncedSearch,
        status: statusFilter,
        payment_method: methodFilter,
      });

      const rows =
        result?.data?.rows ||
        (Array.isArray(result?.data) ? result.data : result?.rows) ||
        [];
      const total = result?.data?.total ?? result?.total ?? rows.length;

      setDeposits(rows);
      setTotalDeposits(total);
    } catch (err) {
      setError(err.message || "Unable to load deposits.");
      setDeposits([]);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, statusFilter, methodFilter]);

  useEffect(() => {
    loadDeposits();
  }, [loadDeposits]);

  const handleCopy = (key, value) => {
    if (!value) return;
    navigator.clipboard.writeText(String(value));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1500);
  };

  const totalPages = Math.max(1, Math.ceil(totalDeposits / limit));

  const successVolumePage = deposits
    .filter((d) => (d.status || "").toUpperCase() === "SUCCESS")
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);

  const pendingOrFailedCount = deposits.filter(
    (d) => (d.status || "").toUpperCase() !== "SUCCESS"
  ).length;

  return (
    <div className="deposits-page">
      {/* Page heading */}
      <div className="deposits-heading">
        <div>
          <h1>Fiat Deposits</h1>
          <p>Monitor user INR deposits, UTR references, gateway fees, and bank settlements.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={loadDeposits}
          disabled={loading}
          title="Refresh deposits"
        >
          <RefreshCw size={15} className={loading ? "spin" : ""} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* Summary cards */}
      <div className="deposit-stats-grid">
        <div className="deposit-stat-card">
          <div className="deposit-stat-icon blue">
            <ArrowDownLeft size={22} />
          </div>
          <p>Total Matching Deposits</p>
          <h2>{totalDeposits}</h2>
        </div>

        <div className="deposit-stat-card">
          <div className="deposit-stat-icon green">
            <CheckCircle2 size={22} />
          </div>
          <p>Successful Volume (Page)</p>
          <h2>{formatINR(successVolumePage)}</h2>
        </div>

        <div className="deposit-stat-card">
          <div className="deposit-stat-icon orange">
            <Clock size={22} />
          </div>
          <p>Pending / Failed (Page)</p>
          <h2>{pendingOrFailedCount}</h2>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="deposits-error-banner">
          <span>{error}</span>
          <button className="retry-btn" onClick={loadDeposits}>
            Retry
          </button>
        </div>
      )}

      {/* Deposits table panel */}
      <section className="deposits-panel">
        <div className="deposits-toolbar">
          <div>
            <h2>All Deposits</h2>
            <p>Search by UTR, reference ID, remitter, or user contact.</p>
          </div>

          <span className="deposits-count">
            Showing {deposits.length} of {totalDeposits} deposits
          </span>
        </div>

        {/* Search and query filters */}
        <div className="deposits-filters">
          <div className="deposit-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by UTR, reference, remitter name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Status</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="PENDING">PENDING</option>
            <option value="FAILED">FAILED</option>
          </select>

          <select
            value={methodFilter}
            onChange={(e) => {
              setMethodFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Payment Methods</option>
            <option value="UPI">UPI</option>
            <option value="IMPS">IMPS</option>
            <option value="NEFT">NEFT</option>
            <option value="RTGS">RTGS</option>
          </select>
        </div>

        {/* Deposits table */}
        <div className="deposits-table-wrapper">
          <table className="deposits-table">
            <thead>
              <tr>
                <th>User / Remitter</th>
                <th>Amount</th>
                <th>Method & UTR</th>
                <th>Source Bank</th>
                <th>Status</th>
                <th>Initiated At</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="no-deposits">
                    Fetching deposit records from server...
                  </td>
                </tr>
              ) : (
                deposits.map((deposit) => {
                  const userLabel =
                    deposit.User?.email ||
                    deposit.User?.phone_number ||
                    deposit.remitter_name ||
                    "Unknown User";

                  const totalFees =
                    Number(deposit.gateway_fee || 0) +
                    Number(deposit.platform_fee || 0);

                  return (
                    <tr key={deposit.id}>
                      <td>
                        <div className="deposit-user-cell">
                          <div className="deposit-avatar">
                            <ArrowDownLeft size={17} />
                          </div>

                          <div>
                            <strong>{userLabel}</strong>
                            <span>
                              {deposit.remitter_name
                                ? `Remitter: ${deposit.remitter_name}`
                                : `User ID: ${(deposit.user_id || "").slice(0, 8)}...`}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="deposit-amount-cell">
                          <strong>{formatINR(deposit.amount)}</strong>
                          <span>
                            {totalFees > 0
                              ? `Fees: ${formatINR(totalFees)}`
                              : "Zero fees"}
                          </span>
                        </div>
                      </td>

                      <td>
                        <div className="deposit-method-cell">
                          <span className="method-chip">
                            {deposit.payment_method || "N/A"}
                          </span>
                          {deposit.utr ? (
                            <div className="mono-copy-row" title={deposit.utr}>
                              <span>UTR: {deposit.utr}</span>
                              <button
                                type="button"
                                className="copy-icon-btn"
                                onClick={() =>
                                  handleCopy(`utr-${deposit.id}`, deposit.utr)
                                }
                                title="Copy UTR"
                              >
                                {copiedKey === `utr-${deposit.id}` ? (
                                  <Check size={13} color="#16a34a" />
                                ) : (
                                  <Copy size={13} />
                                )}
                              </button>
                            </div>
                          ) : (
                            <span className="muted-subtext">
                              Ref: {deposit.payment_reference || "—"}
                            </span>
                          )}
                        </div>
                      </td>

                      <td>
                        <div className="deposit-bank-cell">
                          <strong>{deposit.from_bank_name || "—"}</strong>
                          <span>
                            {deposit.from_account_number
                              ? `A/C: ${deposit.from_account_number}`
                              : deposit.source_identifier || "—"}
                          </span>
                        </div>
                      </td>

                      <td>
                        <DepositStatusBadge status={deposit.status} />
                      </td>

                      <td>
                        {formatDateTime(
                          deposit.initiated_at || deposit.createdAt
                        )}
                      </td>

                      <td>
                        <button
                          className="view-deposit-btn"
                          onClick={() => setSelectedDeposit(deposit)}
                        >
                          View Details
                          <ArrowUpRight size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}

              {!loading && deposits.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-deposits">
                    No deposits found matching the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="deposits-pagination">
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

      {/* Selected deposit details panel */}
      {selectedDeposit && (
        <section className="deposit-detail-panel">
          <div className="detail-heading">
            <div>
              <h2>Deposit Details</h2>
              <p>Complete payment gateway, remitter bank, and wallet settlement audit.</p>
            </div>

            <button
              className="close-detail-btn"
              onClick={() => setSelectedDeposit(null)}
              aria-label="Close deposit details"
            >
              <X size={20} />
            </button>
          </div>

          {/* Top summary bar */}
          <div className="deposit-hero-bar">
            <div className="deposit-hero-left">
              <div className="deposit-hero-icon">
                <ArrowDownLeft size={24} />
              </div>

              <div>
                <h3>{formatINR(selectedDeposit.amount)}</h3>
                <div className="mono-copy-row">
                  <span>ID: {selectedDeposit.id || "—"}</span>
                  {selectedDeposit.id && (
                    <button
                      type="button"
                      className="copy-icon-btn"
                      onClick={() =>
                        handleCopy("detail-id", selectedDeposit.id)
                      }
                      title="Copy Deposit ID"
                    >
                      {copiedKey === "detail-id" ? (
                        <Check size={14} color="#16a34a" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="deposit-hero-badges">
              <span className="method-chip">
                {selectedDeposit.payment_method || "UNKNOWN"}
              </span>
              <DepositStatusBadge status={selectedDeposit.status} />
            </div>
          </div>

          {/* Failure reason callout if present */}
          {selectedDeposit.reason_if_failed && (
            <div className="failure-reason-box">
              <AlertCircle size={18} />
              <div>
                <strong>Failure Reason</strong>
                <p>{selectedDeposit.reason_if_failed}</p>
              </div>
            </div>
          )}

          {/* Amount & Fee Breakdown */}
          <h3 className="detail-section-title">Amount & Fee Breakdown</h3>
          <div className="fee-summary-grid">
            <div className="fee-card">
              <span>Gross Deposit</span>
              <h3>{formatINR(selectedDeposit.amount)}</h3>
            </div>
            <div className="fee-card">
              <span>Gateway Fee</span>
              <h3>{formatINR(selectedDeposit.gateway_fee)}</h3>
            </div>
            <div className="fee-card">
              <span>Platform Fee</span>
              <h3>{formatINR(selectedDeposit.platform_fee)}</h3>
            </div>
            <div className="fee-card highlight">
              <span>Net Credited</span>
              <h3>
                {formatINR(
                  Number(selectedDeposit.amount || 0) -
                    Number(selectedDeposit.gateway_fee || 0) -
                    Number(selectedDeposit.platform_fee || 0)
                )}
              </h3>
            </div>
          </div>

          {/* User & Remitter Bank Information */}
          <h3 className="detail-section-title">User & Remitter Bank Details</h3>
          <div className="detail-grid-2">
            <div className="detail-item">
              <UserRound size={18} />
              <div>
                <span className="detail-label">User Account</span>
                <strong>
                  {selectedDeposit.User?.email ||
                    selectedDeposit.User?.phone_number ||
                    "No contact on record"}
                </strong>
                <span className="detail-sub">
                  User ID: {selectedDeposit.user_id || selectedDeposit.User?.id || "—"}
                </span>
              </div>
            </div>

            <div className="detail-item">
              <Landmark size={18} />
              <div>
                <span className="detail-label">Remitter Name & Bank</span>
                <strong>{selectedDeposit.remitter_name || "—"}</strong>
                <span className="detail-sub">
                  {selectedDeposit.from_bank_name || "Unknown Bank"}
                </span>
              </div>
            </div>

            <div className="detail-item">
              <CreditCard size={18} />
              <div>
                <span className="detail-label">From Account & IFSC</span>
                <strong>{selectedDeposit.from_account_number || "—"}</strong>
                <span className="detail-sub">
                  IFSC: {selectedDeposit.remitter_ifsc || "—"}
                </span>
              </div>
            </div>

            <div className="detail-item">
              <Wallet size={18} />
              <div>
                <span className="detail-label">Virtual Account Number</span>
                <strong>{selectedDeposit.virtual_account_number || "—"}</strong>
                <span className="detail-sub">
                  VA ID: {selectedDeposit.virtual_account_id || "—"}
                </span>
              </div>
            </div>
          </div>

          {/* Payment References & System IDs */}
          <h3 className="detail-section-title">Payment References & Gateway IDs</h3>
          <div className="detail-grid-2">
            <div className="detail-item">
              <Receipt size={18} />
              <div>
                <span className="detail-label">UTR Number</span>
                <strong>{selectedDeposit.utr || "—"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Receipt size={18} />
              <div>
                <span className="detail-label">Payment Reference</span>
                <strong>{selectedDeposit.payment_reference || "—"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Receipt size={18} />
              <div>
                <span className="detail-label">External Transaction ID</span>
                <strong>{selectedDeposit.external_txn_id || "—"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Receipt size={18} />
              <div>
                <span className="detail-label">Source Identifier</span>
                <strong>{selectedDeposit.source_identifier || "—"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Wallet size={18} />
              <div>
                <span className="detail-label">Fiat Wallet ID</span>
                <strong>{selectedDeposit.fiat_wallet_id || "—"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <CreditCard size={18} />
              <div>
                <span className="detail-label">Payment Gateway ID</span>
                <strong>{selectedDeposit.payment_gateway_id || "—"}</strong>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <h3 className="detail-section-title">Settlement Timeline</h3>
          <div className="detail-grid-4">
            <div className="detail-item">
              <CalendarDays size={18} />
              <div>
                <span className="detail-label">Initiated At</span>
                <strong>{formatDateTime(selectedDeposit.initiated_at)}</strong>
              </div>
            </div>

            <div className="detail-item">
              <CheckCircle2 size={18} />
              <div>
                <span className="detail-label">Verified At</span>
                <strong>{formatDateTime(selectedDeposit.verified_at)}</strong>
              </div>
            </div>

            <div className="detail-item">
              <CheckCircle2 size={18} />
              <div>
                <span className="detail-label">Completed At</span>
                <strong>{formatDateTime(selectedDeposit.completed_at)}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Clock size={18} />
              <div>
                <span className="detail-label">Record Created</span>
                <strong>{formatDateTime(selectedDeposit.createdAt)}</strong>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Deposits;
