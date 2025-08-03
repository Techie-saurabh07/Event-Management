import React from 'react';

const Scan = () => 
{
  return (
    <div>
      {/* ----------------Scan Management-------------------- */}
      <div className="p-lg-4 p-1 p-md-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-500 text-dark">Scan Management</h1>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Total Scans:</span>
            <span className="fw-500 text-primary fs-5">0</span>
          </div>
        </div>

        <div className="row g-4">
          {/* Left Section */}
          <div className="col-lg-8">
            {/* Select Section */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-semibold mb-4">Select Section</h5>
                <div className="row g-3">
                  <div className="col-6 col-md-3">
                    <button className="btn w-100 border border-primary text-primary bg-light">
                      <div className="fw-medium">Registration</div>
                      <small className="text-muted">245 scanned</small>
                    </button>
                  </div>
                  <div className="col-6 col-md-3">
                    <button className="btn w-100 border">
                      <div className="fw-medium">Lunch</div>
                      <small className="text-muted">189 scanned</small>
                    </button>
                  </div>
                  <div className="col-6 col-md-3">
                    <button className="btn w-100 border">
                      <div className="fw-medium">Dinner</div>
                      <small className="text-muted">156 scanned</small>
                    </button>
                  </div>
                  <div className="col-6 col-md-3">
                    <button className="btn w-100 border">
                      <div className="fw-medium">Certificates</div>
                      <small className="text-muted">98 scanned</small>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Scan Area */}
            <div className="card shadow-sm">
              <div className="card-body text-center">
                <div
                  className="mx-auto bg-light rounded d-flex align-items-center justify-content-center mb-3"
                  style={{ width: "120px", height: "120px" }}
                >
                  <i className="bi bi-qr-code fs-1 text-muted"></i>
                </div>
                <h5 className="fw-semibold mb-2">Scanning for Registration</h5>
                <p className="text-muted">
                  Position the QR code within the frame to scan
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button className="btn btn-primary d-flex align-items-center gap-2">
                    <i className="bi bi-camera"></i> Start Camera
                  </button>
                  <button className="btn btn-secondary">Manual Entry</button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-4">
            {/* Recent Scans */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-semibold mb-4">Recent Scans</h5>
                <div className="d-flex align-items-center bg-light rounded p-2 mb-2">
                  <div
                    className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center"
                    style={{width: "32px" , height: "32px"}}
                  >
                    <i className="bi bi-check-circle"></i>
                  </div>
                  <div className="ms-3">
                    <div className="fw-medium">John Smith</div>
                    <small className="text-muted">STU001 • 10:30 AM</small>
                  </div>
                </div>
                <div className="d-flex align-items-center bg-light rounded p-2 mb-2">
                  <div
                    className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center"
                    style={{width: "32px" , height: "32px"}}
                  >
                    <i className="bi bi-check-circle"></i>
                  </div>
                  <div className="ms-3">
                    <div className="fw-medium">Jane Doe</div>
                    <small className="text-muted">STU002 • 10:32 AM</small>
                  </div>
                </div>
                <div className="d-flex align-items-center bg-light rounded p-2 mb-2">
                  <div
                    className="rounded-circle bg-danger bg-opacity-10 text-danger d-flex align-items-center justify-content-center"
                    style={{width: "32px" , height: "32px"}}
                  >
                    <i className="bi bi-x-circle"></i>
                  </div>
                  <div className="ms-3">
                    <div className="fw-medium">Mike Johnson</div>
                    <small className="text-muted">STU003 • 10:35 AM</small>
                  </div>
                </div>
                <div className="d-flex align-items-center bg-light rounded p-2">
                  <div
                    className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center"
                    style={{width: "32px" , height: "32px"}}
                  >
                    <i className="bi bi-check-circle"></i>
                  </div>
                  <div className="ms-3">
                    <div className="fw-medium">Sarah Wilson</div>
                    <small className="text-muted">STU004 • 10:37 AM</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Scan Statistics */}
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="fw-semibold mb-4">Scan Statistics</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Successful Scans</span>
                  <span className="fw-semibold text-success">687</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Failed Scans</span>
                  <span className="fw-semibold text-danger">12</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Success Rate</span>
                  <span className="fw-semibold text-primary">98.3%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Scan;
