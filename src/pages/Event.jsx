import React from 'react';

const Event = () => 
{
  return(
    <div>
      <div className="p-lg-4 p-1 p-md-4">

        <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h3 fw-500 text-dark">Event Management</h1>
            <button className="btn btn-primary d-flex align-items-center gap-2">
            <i className="bi bi-plus-lg"></i>
            <span className="d-none d-sm-inline-block">Create Event</span>
            </button>
        </div>

         {/* Event Cards  */}
        <div className="row g-4">
             {/* Event 1  */}
            <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
                <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                    <h5 className="card-title mb-2 fw-semibold">Annual Tech Summit</h5>
                    <span className="badge bg-success">Active</span>
                    </div>
                    <div className="text-end">
                    <p className="h4 fw-500 text-primary mb-0">905</p>
                    <p className="small text-muted">Registered</p>
                    </div>
                </div>

                 {/* Event Details */}
                <ul className="list-unstyled mb-4">
                    <li className="d-flex align-items-center mb-2 text-muted">
                    <i className="bi bi-calendar-event me-2"></i> 2024-03-15
                    </li>
                    <li className="d-flex align-items-center mb-2 text-muted">
                    <i className="bi bi-clock me-2"></i> 09:00 - 17:00
                    </li>
                    <li className="d-flex align-items-center text-muted">
                    <i className="bi bi-geo-alt me-2"></i> Tech Convention Center
                    </li>
                </ul>

                 {/* Sections */}
                <h6 className="fw-semibold mb-2">Sections</h6>
                <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark">Registration</span>
                    <span className="badge bg-light text-dark">Lunch</span>
                    <span className="badge bg-light text-dark">Dinner</span>
                    <span className="badge bg-light text-dark">Certificates</span>
                </div>

                 {/* Actions  */}
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary w-50">View Details</button>
                    <button className="btn btn-outline-success w-50">Download Report</button>
                </div>
                </div>
            </div>
            </div>

             {/* Event 2  */}
            <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
                <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                    <h5 className="card-title mb-2 fw-semibold">Innovation Workshop</h5>
                    <span className="badge bg-info text-dark">Upcoming</span>
                    </div>
                    <div className="text-end">
                    <p className="h4 fw-500 text-primary mb-0">567</p>
                    <p className="small text-muted">Registered</p>
                    </div>
                </div>

                 {/* Event Details */}
                <ul className="list-unstyled mb-4">
                    <li className="d-flex align-items-center mb-2 text-muted">
                    <i className="bi bi-calendar-event me-2"></i> 2024-03-20
                    </li>
                    <li className="d-flex align-items-center mb-2 text-muted">
                    <i className="bi bi-clock me-2"></i> 10:00 - 18:00
                    </li>
                    <li className="d-flex align-items-center text-muted">
                    <i className="bi bi-geo-alt me-2"></i> Innovation Hub
                    </li>
                </ul>

                 {/* Sections  */}
                <h6 className="fw-semibold mb-2">Sections</h6>
                <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark">Registration</span>
                    <span className="badge bg-light text-dark">Workshop</span>
                    <span className="badge bg-light text-dark">Networking</span>
                    <span className="badge bg-light text-dark">Certificates</span>
                </div>

                {/* Actions */}
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary w-50">View Details</button>
                    <button className="btn btn-outline-success w-50">Download Report</button>
                </div>
                </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  )
}
export default Event;
