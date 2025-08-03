import React from "react";

const ViewQR = () => {
  return (
    <div className="p-lg-4 p-1 p-md-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <h1 className="h3 fw-500 text-dark">QR Code Management</h1>
        <button className="btn btn-primary d-flex align-items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-qr-code"
          >
            <rect width="5" height="5" x="3" y="3" rx="1"></rect>
            <rect width="5" height="5" x="16" y="3" rx="1"></rect>
            <rect width="5" height="5" x="3" y="16" rx="1"></rect>
            <path d="M21 16h-3a2 2 0 0 0-2 2v3"></path>
            <path d="M21 21v.01"></path>
            <path d="M12 7v3a2 2 0 0 1-2 2H7"></path>
            <path d="M3 12h.01"></path>
            <path d="M12 3h.01"></path>
            <path d="M12 16v.01"></path>
            <path d="M16 12h1"></path>
            <path d="M21 12v.01"></path>
            <path d="M12 21v-1"></path>
          </svg>
          Generate QR Code
        </button>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="mb-0 fw-semibold">Generated QR Codes</h5>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Event & Section</th>
                    <th>Generated</th>
                    <th>Scans</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="fw-medium text-dark">
                        Annual Tech Summit
                      </div>
                      <small className="text-muted">Registration</small>
                    </td>
                    <td>2024-03-10</td>
                    <td className="fw-500">245</td>
                    <td>
                      <span className="badge bg-success">Active</span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-link text-primary">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-success">
                          <i className="bi bi-download"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-secondary">
                          <i className="bi bi-arrow-repeat"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="fw-medium text-dark">
                        Annual Tech Summit
                      </div>
                      <small className="text-muted">Registration</small>
                    </td>
                    <td>2024-03-10</td>
                    <td className="fw-500">245</td>
                    <td>
                      <span className="badge bg-success">Active</span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-link text-primary">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-success">
                          <i className="bi bi-download"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-secondary">
                          <i className="bi bi-arrow-repeat"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="fw-medium text-dark">
                        Annual Tech Summit
                      </div>
                      <small className="text-muted">Registration</small>
                    </td>
                    <td>2024-03-10</td>
                    <td className="fw-500">245</td>
                    <td>
                      <span className="badge bg-success">Active</span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-link text-primary">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-success">
                          <i className="bi bi-download"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-secondary">
                          <i className="bi bi-arrow-repeat"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm mb-4">
            <div className="card-body text-center">
              <h5 className="mb-3">QR Code Preview</h5>
              <div
                className="border p-3 rounded d-flex justify-content-center mb-3"
                style={{ width: "150px", height: "150px", margin: "auto"}}
              >
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M0 0h100v100H0z' fill='%23fff'/%3E%3Cpath d='M20 20h10v10H20zM40 20h10v10H40zM60 20h10v10H60zM20 40h10v10H20zM60 40h10v10H60zM20 60h10v10H20zM40 60h10v10H40zM60 60h10v10H60z' fill='%23000'/%3E%3C/svg%3E"
                  className="img-fluid"
                  alt="QR Preview"
                />
              </div>
              <p className="small text-muted">
                Registration - Annual Tech Summit
              </p>
              <div className="d-flex gap-2">
                <button className="btn-download btn-sm w-50">Download</button>
                <button className="btn-print btn-sm w-50">Print</button>
              </div>
            </div>
          </div>

          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="mb-3">Generate New QR Code</h5>
              <div className="mb-3">
                <label className="form-label">Select Event</label>
                <select className="form-select">
                  <option>Annual Tech Summit</option>
                  <option>Innovation Workshop</option>
                  <option>Leadership Conference</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Select Section</label>
                <select className="form-select">
                  <option>Registration</option>
                  <option>Lunch</option>
                  <option>Dinner</option>
                  <option>Certificates</option>
                </select>
              </div>
              <button className="btn btn-primary w-100">
                Generate QR Code
              </button>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">QR Statistics</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Total QR Codes</span>
                <span className="fw-semibold">4</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Active Codes</span>
                <span className="fw-semibold text-success">3</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Total Scans</span>
                <span className="fw-semibold text-primary">590</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewQR;
