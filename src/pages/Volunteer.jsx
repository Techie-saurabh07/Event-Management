import React from 'react';

const Volunteer = () => 
{
  return (
    <div>
      
     {/* ------------Volunteer Management------------ */}
      <div className="p-lg-4 p-1 p-md-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h3 fw-500 text-dark">Volunteer Management</h1>
            <button className="btn btn-primary d-flex align-items-center gap-2">
            <i className="bi bi-plus-lg"></i>
            
             <span className="d-none d-sm-inline-block"> Add Volunteer</span>
            </button>
        </div>

        <div className="row g-4 mb-4">
            {/* Volunteer Table  */}
            <div className="col-lg-8">
            <div className="card shadow-sm">
                <div className="card-header bg-white">
                <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                    <i className="bi bi-search text-muted"></i>
                    </span>
                    <input type="text" className="form-control border-start-0" placeholder="Search volunteers..."/>
                </div>
                </div>
                <div className="table-responsive">
                <table className="table align-middle mb-0">
                    <thead className="table-light">
                    <tr>
                        <th>Volunteer</th>
                        <th>Committee</th>
                        <th>Section</th>
                        <th>Scanned</th>
                        <th>Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td>
                        <div className="fw-medium">Alice Johnson</div>
                        <small className="text-muted">alice@example.com</small>
                        </td>
                        <td><span className="badge bg-primary">Registration</span></td>
                        <td>Registration Desk</td>
                        <td><span className="fw-semibold">45</span></td>
                        <td><span className="badge bg-success">Active</span></td>
                    </tr>
                    <tr>
                        <td>
                        <div className="fw-medium">Bob Smith</div>
                        <small className="text-muted">bob@example.com</small>
                        </td>
                        <td><span className="badge bg-primary">Food Service</span></td>
                        <td>Lunch</td>
                        <td><span className="fw-semibold">67</span></td>
                        <td><span className="badge bg-success">Active</span></td>
                    </tr>
                    <tr>
                        <td>
                        <div className="fw-medium">Carol Davis</div>
                        <small className="text-muted">carol@example.com</small>
                        </td>
                        <td><span className="badge bg-primary">Certificates</span></td>
                        <td>Certificate Distribution</td>
                        <td><span className="fw-semibold">23</span></td>
                        <td><span className="badge bg-danger">Inactive</span></td>
                    </tr>
                    </tbody>
                </table>
                </div>
            </div>
            </div>

            {/* Committees Section */}
            <div className="col-lg-4">
            <div className="card shadow-sm">
                <div className="card-body">
                <h5 className="fw-500 mb-4">Committees</h5>

                {/* Committee Item */}
                <div className="border rounded p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-semibold mb-0">Registration</h6>
                    <span className="text-muted small d-flex align-items-center">
                        <i className="bi bi-people me-1"></i> 25
                    </span>
                    </div>
                    <small className="text-muted">Sections:</small>
                    <div className="mt-2">
                    <span className="badge bg-light text-dark me-1">Registration Desk</span>
                    <span className="badge bg-light text-dark">Information</span>
                    </div>
                </div>

                <div className="border rounded p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-semibold mb-0">Food Service</h6>
                    <span className="text-muted small d-flex align-items-center">
                        <i className="bi bi-people me-1"></i> 18
                    </span>
                    </div>
                    <small className="text-muted">Sections:</small>
                    <div className="mt-2">
                    <span className="badge bg-light text-dark me-1">Lunch</span>
                    <span className="badge bg-light text-dark me-1">Dinner</span>
                    <span className="badge bg-light text-dark">Refreshments</span>
                    </div>
                </div>

                <div className="border rounded p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-semibold mb-0">Certificates</h6>
                    <span className="text-muted small d-flex align-items-center">
                        <i className="bi bi-people me-1"></i> 12
                    </span>
                    </div>
                    <small className="text-muted">Sections:</small>
                    <div className="mt-2">
                    <span className="badge bg-light text-dark me-1">Certificate Distribution</span>
                    <span className="badge bg-light text-dark">Verification</span>
                    </div>
                </div>

                <div className="border rounded p-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-semibold mb-0">Technical</h6>
                    <span className="text-muted small d-flex align-items-center">
                        <i className="bi bi-people me-1"></i> 15
                    </span>
                    </div>
                    <small className="text-muted">Sections:</small>
                    <div className="mt-2">
                    <span className="badge bg-light text-dark me-1">AV Support</span>
                    <span className="badge bg-light text-dark">IT Help</span>
                    </div>
                </div>

                </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Volunteer;
