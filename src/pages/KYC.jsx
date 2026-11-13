
import { useState } from "react";
import {
  FileCheck,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Eye,
  X,
} from "lucide-react";
import "./KYC.css";

// Mock KYC application data
const initialApplications = [
  {
    id: "KYC-1001",
    userId: "USR-1001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    documentType: "Aadhaar Card",
    submittedDate: "2026-10-28",
    status: "Pending",
    documentNumber: "XXXX-XXXX-1234",
    country: "India",
    dateOfBirth: "1998-05-12",
  },
  {
    id: "KYC-1002",
    userId: "USR-1002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    documentType: "PAN Card",
    submittedDate: "2026-10-27",
    status: "Approved",
    documentNumber: "ABCDE****F",
    country: "India",
    dateOfBirth: "2000-08-21",
  },
  {
    id: "KYC-1003",
    userId: "USR-1003",
    name: "Amit Kumar",
    email: "amit.kumar@gmail.com",
    documentType: "Passport",
    submittedDate: "2026-10-26",
    status: "Approved",
    documentNumber: "P********",
    country: "India",
    dateOfBirth: "1997-02-15",
  },
  {
    id: "KYC-1004",
    userId: "USR-1004",
    name: "Neha Singh",
    email: "neha.singh@gmail.com",
    documentType: "Aadhaar Card",
    submittedDate: "2026-10-25",
    status: "Rejected",
    documentNumber: "XXXX-XXXX-5678",
    country: "India",
    dateOfBirth: "1999-11-03",
  },
  {
    id: "KYC-1005",
    userId: "USR-1005",
    name: "Vikram Patel",
    email: "vikram.patel@gmail.com",
    documentType: "PAN Card",
    submittedDate: "2026-10-24",
    status: "Approved",
    documentNumber: "FGHIJ****K",
    country: "India",
    dateOfBirth: "1996-06-18",
  },
];

function KYC() {
  const [applications, setApplications] = useState(initialApplications);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [documentFilter, setDocumentFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  // Search and filter applications
  const filteredApplications = applications.filter((application) => {
    const searchMatch =
      application.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.email.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "All" || application.status === statusFilter;

    const documentMatch =
      documentFilter === "All" ||
      application.documentType === documentFilter;

    return searchMatch && statusMatch && documentMatch;
  });

  // Calculate overview card values
  const totalApplications = applications.length;

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;

  const approvedCount = applications.filter(
    (application) => application.status === "Approved"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  // Update an application's KYC status
  const updateStatus = (applicationId, newStatus) => {
    setApplications((previousApplications) =>
      previousApplications.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              status: newStatus,
              rejectionReason:
                newStatus === "Rejected" ? rejectionReason : "",
            }
          : application
      )
    );

    setSelectedApplication(null);
    setRejectionReason("");
  };

  // Display date in a readable format
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="kyc-page">
      {/* Page heading */}
      <div className="kyc-header">
        <div>
          <h1>KYC Verification</h1>
          <p>Review and manage user identity verification applications.</p>
        </div>
      </div>

      {/* Overview cards */}
      <div className="kyc-stats">
        <div className="kyc-stat-card">
          <div className="kyc-stat-icon total">
            <FileCheck size={22} />
          </div>
          <div>
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
          </div>
        </div>

        <div className="kyc-stat-card">
          <div className="kyc-stat-icon pending">
            <Clock size={22} />
          </div>
          <div>
            <p>Pending Review</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="kyc-stat-card">
          <div className="kyc-stat-icon approved">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Approved</p>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="kyc-stat-card">
          <div className="kyc-stat-icon rejected">
            <XCircle size={22} />
          </div>
          <div>
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </div>

      {/* Applications section */}
      <div className="kyc-content">
        <div className="kyc-section-header">
          <div>
            <h2>KYC Applications</h2>
            <p>View and review submitted documents.</p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="kyc-filters">
          <div className="kyc-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, user ID or email..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={documentFilter}
            onChange={(event) => setDocumentFilter(event.target.value)}
          >
            <option value="All">All Documents</option>
            <option value="Aadhaar Card">Aadhaar Card</option>
            <option value="PAN Card">PAN Card</option>
            <option value="Passport">Passport</option>
          </select>
        </div>

        {/* Applications table */}
        <div className="kyc-table-wrapper">
          <table className="kyc-table">
            <thead>
              <tr>
                <th>User</th>
                <th>User ID</th>
                <th>Document Type</th>
                <th>Submitted Date</th>
                <th>KYC Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <tr key={application.id}>
                    <td>
                      <div className="kyc-user">
                        <div className="kyc-avatar">
                          {application.name.charAt(0)}
                        </div>
                        <div>
                          <strong>{application.name}</strong>
                          <span>{application.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{application.userId}</td>
                    <td>{application.documentType}</td>
                    <td>{formatDate(application.submittedDate)}</td>

                    <td>
                      <span
                        className={`kyc-status ${application.status.toLowerCase()}`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="kyc-view-btn"
                        onClick={() => setSelectedApplication(application)}
                      >
                        <Eye size={16} />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="kyc-empty">
                    No KYC applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application details modal */}
      {selectedApplication && (
        <div
          className="kyc-modal-overlay"
          onClick={() => {
            setSelectedApplication(null);
            setRejectionReason("");
          }}
        >
          <div
            className="kyc-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="kyc-modal-header">
              <div>
                <h2>KYC Application Details</h2>
                <p>{selectedApplication.id}</p>
              </div>

              <button
                className="kyc-close-btn"
                onClick={() => {
                  setSelectedApplication(null);
                  setRejectionReason("");
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="kyc-details">
              <div className="kyc-detail-item">
                <span>Full Name</span>
                <strong>{selectedApplication.name}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>User ID</span>
                <strong>{selectedApplication.userId}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Email</span>
                <strong>{selectedApplication.email}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Date of Birth</span>
                <strong>{formatDate(selectedApplication.dateOfBirth)}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Country</span>
                <strong>{selectedApplication.country}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Document Type</span>
                <strong>{selectedApplication.documentType}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Document Number</span>
                <strong>{selectedApplication.documentNumber}</strong>
              </div>

              <div className="kyc-detail-item">
                <span>Submitted Date</span>
                <strong>
                  {formatDate(selectedApplication.submittedDate)}
                </strong>
              </div>

              <div className="kyc-detail-item">
                <span>KYC Status</span>
                <strong
                  className={`kyc-status ${selectedApplication.status.toLowerCase()}`}
                >
                  {selectedApplication.status}
                </strong>
              </div>
            </div>

            {/* Rejection reason */}
            {selectedApplication.status === "Pending" && (
              <div className="kyc-review-actions">
                <label htmlFor="rejection-reason">
                  Rejection reason (required to reject)
                </label>

                <select
                  id="rejection-reason"
                  value={rejectionReason}
                  onChange={(event) => setRejectionReason(event.target.value)}
                >
                  <option value="">Select a reason</option>
                  <option value="Invalid document">Invalid document</option>
                  <option value="Document expired">Document expired</option>
                  <option value="Name mismatch">Name mismatch</option>
                  <option value="Blurry or unreadable">
                    Blurry or unreadable
                  </option>
                  <option value="Selfie verification failed">
                    Selfie verification failed
                  </option>
                  <option value="Other">Other</option>
                </select>

                <div className="kyc-action-buttons">
                  <button
                    className="kyc-reject-btn"
                    disabled={!rejectionReason}
                    onClick={() =>
                      updateStatus(selectedApplication.id, "Rejected")
                    }
                  >
                    Reject Application
                  </button>

                  <button
                    className="kyc-approve-btn"
                    onClick={() =>
                      updateStatus(selectedApplication.id, "Approved")
                    }
                  >
                    Approve Application
                  </button>
                </div>
              </div>
            )}

            {selectedApplication.status === "Rejected" &&
              selectedApplication.rejectionReason && (
                <p className="kyc-rejection-info">
                  Rejection reason: {selectedApplication.rejectionReason}
                </p>
              )}

            {selectedApplication.status !== "Pending" && (
              <p className="kyc-reviewed-message">
                This application has already been reviewed.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default KYC;
