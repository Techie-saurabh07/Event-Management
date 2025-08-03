import DetailCard from "../components/DetailCard";

const Dashboard = () => {
  return (
    <div className="p-lg-4 p-1 p-md-4">
      <h3>Dashboard</h3>
      <div className="row my-4">
        <DetailCard text="Volunteer" price="1000" bg="bg-primary" />
        <DetailCard text="Total Volunteers" price="142" bg="bg-dark" />
        <DetailCard text="Total Sections" price="8" bg="bg-success" />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <div className="card p-3">
            <h5>Recent Events</h5>
            <div className="mt-3">
              <div className="bg-light rounded mb-3 p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-0">Annual Tech Summit</h6>
                    <small>Jan 25, 2025 | 09:00 AM - 05:00 PM</small>
                  </div>
                  <div>
                    <span className="badge bg-success">Active</span>
                  </div>
                </div>
              </div>
              <div className="bg-light rounded mb-3 p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-0">Innovation Workshop</h6>
                    <small>Feb 10, 2025 | 10:00 AM - 06:00 PM</small>
                  </div>
                  <div>
                    <span className="badge bg-primary">Upcoming</span>
                  </div>
                </div>
              </div>
              <div className="bg-light rounded mb-3 p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-0">Leadership Conference</h6>
                    <small>Jan 15, 2025 | 09:30 AM - 04:30 PM</small>
                  </div>
                  <div>
                    <span className="badge bg-secondary">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card p-3">
            <h5>Quick Actions</h5>
            <div className="d-flex flex-column gap-2 mt-3 quick-action">
              <a href="#" className="create">
                <h5 className="fw-500">Create New Event</h5>
                <p className="mb-0">Set up a new event with sections</p>
              </a>
              <a href="#" className="add">
                <h5 className="fw-500">Add Volunteers</h5>
                <p className="mb-0">Assign volunteers to committees</p>
              </a>
              <a href="#" className="report">
                <h5 className="fw-500">View Reports</h5>
                <p className="mb-0">Download registration reports</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
