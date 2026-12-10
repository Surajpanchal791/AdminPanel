
import { useState } from "react";
import {
  ArrowDownToLine,
  Wallet,
  Clock,
  XCircle,
  Search,
  Eye,
  X,
} from "lucide-react";

import "./Deposits.css";

// Mock deposit data
const initialDeposits = [
  {
    id: "DEP-1001",
    userId: "USR-001",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    asset: "BTC",
    amount: 0.025,
    inrValue: 225000,
    network: "Bitcoin",
    senderAddress: "bc1q8x7k...9p2m",
    depositAddress: "bc1qexchange...4k8n",
    transactionHash: "a83f92bc71d4e6f8a1c5",
    confirmations: 12,
    requiredConfirmations: 3,
    fee: 0,
    date: "2026-11-15T10:30:00",
    status: "Completed",
  },
  {
    id: "DEP-1002",
    userId: "USR-002",
    name: "Priya Verma",
    email: "priya@example.com",
    asset: "ETH",
    amount: 1.5,
    inrValue: 375000,
    network: "Ethereum",
    senderAddress: "0x7a3b...91fc",
    depositAddress: "0xexchange...8d21",
    transactionHash: "b72d81fa45c9e2a6",
    confirmations: 1,
    requiredConfirmations: 12,
    fee: 0,
    date: "2026-11-16T11:45:00",
    status: "Confirming",
  },
  {
    id: "DEP-1003",
    userId: "USR-003",
    name: "Amit Kumar",
    email: "amit@example.com",
    asset: "USDT",
    amount: 500,
    inrValue: 45000,
    network: "TRON",
    senderAddress: "TX8abc...72kl",
    depositAddress: "TQexchange...91mn",
    transactionHash: "c91e62ab83f7d5a4",
    confirmations: 0,
    requiredConfirmations: 20,
    fee: 0,
    date: "2026-11-16T14:20:00",
    status: "Pending",
  },
  {
    id: "DEP-1004",
    userId: "USR-004",
    name: "Neha Singh",
    email: "neha@example.com",
    asset: "BTC",
    amount: 0.01,
    inrValue: 90000,
    network: "Bitcoin",
    senderAddress: "bc1q2m9...7x5p",
    depositAddress: "bc1qexchange...4k8n",
    transactionHash: "d12a73bc94e8f6a1",
    confirmations: 0,
    requiredConfirmations: 3,
    fee: 0,
    date: "2026-11-16T16:10:00",
    status: "Under Review",
  },
  {
    id: "DEP-1005",
    userId: "USR-005",
    name: "Vikram Patel",
    email: "vikram@example.com",
    asset: "ETH",
    amount: 0.8,
    inrValue: 200000,
    network: "Ethereum",
    senderAddress: "0x9c4d...23ab",
    depositAddress: "0xexchange...8d21",
    transactionHash: "e23b84cd15f9a7b2",
    confirmations: 0,
    requiredConfirmations: 12,
    fee: 0,
    date: "2026-11-17T09:15:00",
    status: "Failed",
  },
];

function Deposits() {
  // Store deposit records
  const [deposits] = useState(initialDeposits);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [assetFilter, setAssetFilter] = useState("All");
  const [networkFilter, setNetworkFilter] = useState("All");

  // Store the deposit selected for the details modal
  const [selectedDeposit, setSelectedDeposit] = useState(null);

  // Calculate overview values
  const totalDeposits = deposits.length;

  const totalVolume = deposits.reduce(
    (total, deposit) => total + deposit.inrValue,
    0
  );

  const pendingDeposits = deposits.filter(
    (deposit) =>
      deposit.status === "Pending" ||
      deposit.status === "Confirming"
  ).length;

  const failedDeposits = deposits.filter(
    (deposit) => deposit.status === "Failed"
  ).length;

  // Search and filter deposits
  const filteredDeposits = deposits.filter((deposit) => {
    const search = searchTerm.toLowerCase();

    const searchMatch =
      deposit.id.toLowerCase().includes(search) ||
      deposit.userId.toLowerCase().includes(search) ||
      deposit.name.toLowerCase().includes(search) ||
      deposit.transactionHash.toLowerCase().includes(search);

    const statusMatch =
      statusFilter === "All" || deposit.status === statusFilter;

    const assetMatch =
      assetFilter === "All" || deposit.asset === assetFilter;

    const networkMatch =
      networkFilter === "All" || deposit.network === networkFilter;

    return searchMatch && statusMatch && assetMatch && networkMatch;
  });

  // Format Indian currency
  const formatINR = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  // Format date
  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="deposits-page">
      {/* Page heading */}
      <div className="deposits-header">
        <div>
          <h1>Deposits</h1>
          <p>Monitor and review incoming user deposits.</p>
        </div>
      </div>

      {/* Overview cards */}
      <div className="deposit-stats">
        <div className="deposit-stat-card">
          <div className="deposit-stat-icon blue">
            <Wallet size={22} />
          </div>
          <div>
            <p>Total Deposits</p>
            <h2>{totalDeposits}</h2>
          </div>
        </div>

        <div className="deposit-stat-card">
          <div className="deposit-stat-icon green">
            <ArrowDownToLine size={22} />
          </div>
          <div>
            <p>Total Deposit Volume</p>
            <h2>{formatINR(totalVolume)}</h2>
          </div>
        </div>

        <div className="deposit-stat-card">
          <div className="deposit-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <p>Pending Deposits</p>
            <h2>{pendingDeposits}</h2>
          </div>
        </div>

        <div className="deposit-stat-card">
          <div className="deposit-stat-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <p>Failed Deposits</p>
            <h2>{failedDeposits}</h2>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="deposit-toolbar">
        <div className="deposit-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search ID, user, or transaction hash..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirming">Confirming</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
          <option value="Under Review">Under Review</option>
        </select>

        <select
          value={assetFilter}
          onChange={(event) => setAssetFilter(event.target.value)}
        >
          <option value="All">All Assets</option>
          <option value="BTC">BTC</option>
          <option value="ETH">ETH</option>
          <option value="USDT">USDT</option>
        </select>

        <select
          value={networkFilter}
          onChange={(event) => setNetworkFilter(event.target.value)}
        >
          <option value="All">All Networks</option>
          <option value="Bitcoin">Bitcoin</option>
          <option value="Ethereum">Ethereum</option>
          <option value="TRON">TRON</option>
        </select>
      </div>

      {/* Deposits table */}
      <div className="deposit-table-container">
        <div className="deposit-table-heading">
          <h3>Deposit History</h3>
          <span>{filteredDeposits.length} records</span>
        </div>

        <div className="deposit-table-scroll">
          <table className="deposit-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>User</th>
                <th>Asset</th>
                <th>Amount</th>
                <th>Network</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDeposits.length > 0 ? (
                filteredDeposits.map((deposit) => (
                  <tr key={deposit.id}>
                    <td className="deposit-id">{deposit.id}</td>

                    <td>
                      <div className="deposit-user">
                        <strong>{deposit.name}</strong>
                        <span>{deposit.userId}</span>
                      </div>
                    </td>

                    <td>{deposit.asset}</td>

                    <td>
                      <div className="deposit-amount">
                        <strong>
                          {deposit.amount} {deposit.asset}
                        </strong>
                        <span>{formatINR(deposit.inrValue)}</span>
                      </div>
                    </td>

                    <td>{deposit.network}</td>

                    <td>{formatDate(deposit.date)}</td>

                    <td>
                      <span
                        className={`deposit-status ${deposit.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {deposit.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="deposit-view-btn"
                        onClick={() => setSelectedDeposit(deposit)}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="deposit-empty">
                    No deposits found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deposit details modal */}
      {selectedDeposit && (
        <div
          className="deposit-modal-overlay"
          onClick={() => setSelectedDeposit(null)}
        >
          <div
            className="deposit-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="deposit-modal-header">
              <div>
                <h2>Deposit Details</h2>
                <p>{selectedDeposit.id}</p>
              </div>

              <button
                className="deposit-close-btn"
                onClick={() => setSelectedDeposit(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="deposit-modal-content">
              <div className="deposit-detail-section">
                <h3>User Information</h3>

                <div className="deposit-detail-grid">
                  <div>
                    <span>Name</span>
                    <strong>{selectedDeposit.name}</strong>
                  </div>

                  <div>
                    <span>User ID</span>
                    <strong>{selectedDeposit.userId}</strong>
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>{selectedDeposit.email}</strong>
                  </div>
                </div>
              </div>

              <div className="deposit-detail-section">
                <h3>Transaction Information</h3>

                <div className="deposit-detail-grid">
                  <div>
                    <span>Asset</span>
                    <strong>{selectedDeposit.asset}</strong>
                  </div>

                  <div>
                    <span>Amount</span>
                    <strong>
                      {selectedDeposit.amount} {selectedDeposit.asset}
                    </strong>
                  </div>

                  <div>
                    <span>INR Value</span>
                    <strong>{formatINR(selectedDeposit.inrValue)}</strong>
                  </div>

                  <div>
                    <span>Network</span>
                    <strong>{selectedDeposit.network}</strong>
                  </div>

                  <div>
                    <span>Network Fee</span>
                    <strong>{selectedDeposit.fee} {selectedDeposit.asset}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{formatDate(selectedDeposit.date)}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>{selectedDeposit.status}</strong>
                  </div>
                </div>
              </div>

              <div className="deposit-detail-section">
                <h3>Blockchain Information</h3>

                <div className="deposit-detail-grid">
                  <div>
                    <span>Sender Address</span>
                    <strong>{selectedDeposit.senderAddress}</strong>
                  </div>

                  <div>
                    <span>Deposit Address</span>
                    <strong>{selectedDeposit.depositAddress}</strong>
                  </div>

                  <div>
                    <span>Transaction Hash</span>
                    <strong>{selectedDeposit.transactionHash}</strong>
                  </div>

                  <div>
                    <span>Confirmations</span>
                    <strong>
                      {selectedDeposit.confirmations} /{" "}
                      {selectedDeposit.requiredConfirmations}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="deposit-modal-footer">
              <button onClick={() => setSelectedDeposit(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Deposits;
