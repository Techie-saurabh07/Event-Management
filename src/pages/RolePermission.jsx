import React from 'react';

const RolePermission = () => 
{
  return(
    <div>
      {/* ------------Role and Permission Management */}
      <div className="p-lg-4 p-1 p-md-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-500">Role & Permissions Management</h3>
            <button className="btn btn-primary"><i className="bi bi-plus-lg"></i> 
             
              <span className="d-none d-sm-inline-block"> Create Role</span>
            </button>
        </div>

        <div className="row g-4">
     {/* System Roles */}
            <div className="col-lg-6">
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                    <h5 className="fw-500 mb-3">System Roles</h5>

                    {/* Role 1  */}
                    <div className="border rounded p-3 mb-3">
                        <div className="d-flex align-items-center mb-2">
                        <div className="role-icon bg-pink me-2"><i className="bi bi-shield-lock"></i></div>
                        <div className="flex-grow-1">
                            <strong>Super Admin</strong>
                            <p className="mb-0 text-muted" style={{fontSize: "14px"}}>Full system access with all permissions</p>
                        </div>
                        <span className="text-muted"><i className="bi bi-people"></i> 2</span>
                        </div>
                        <p className="mb-1"><strong>Permissions:</strong></p>
                        <div>
                        <span className="permission-tag">Create Events</span>
                        <span className="permission-tag">Manage Users</span>
                        <span className="permission-tag">System Settings</span>
                        <span className="permission-tag">View Reports</span>
                        </div>
                        <div className="mt-3 d-flex">
                        <button className="btn btn-outline-primary me-2">Edit Role</button>
                        <button className="btn btn-light">View Users</button>
                        </div>
                    </div>

                    {/* Role 2  */}
                    <div className="border rounded p-3 mb-3">
                        <div className="d-flex align-items-center mb-2">
                        <div className="role-icon bg-blue me-2"><i className="bi bi-calendar-event"></i></div>
                        <div className="flex-grow-1">
                            <strong>Event Manager</strong>
                            <p className="mb-0 text-muted" style={{fontSize: "14px"}}>Can create and manage events</p>
                        </div>
                        <span className="text-muted"><i className="bi bi-people"></i> 5</span>
                        </div>
                        <p className="mb-1"><strong>Permissions:</strong></p>
                        <div>
                        <span className="permission-tag">Create Events</span>
                        <span className="permission-tag">Manage Volunteers</span>
                        <span className="permission-tag">View Reports</span>
                        </div>
                        <div className="mt-3 d-flex">
                        <button className="btn btn-outline-primary me-2">Edit Role</button>
                        <button className="btn btn-light">View Users</button>
                        </div>
                    </div>

                    </div>
                </div>
            </div>

            {/* Available Permissions */}
            <div className="col-lg-6">
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                <h5 className="fw-500 mb-3">Available Permissions</h5>
                <ul className="list-group">
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Create Events</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Edit Events</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Delete Events</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Manage Users</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Manage Volunteers</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Scan Students</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>View Reports</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-gear me-2"></i>Export Data</span>
                    <input className="form-check-input" type="checkbox"/>
                    </li>
                </ul>
                </div>
            </div>
            <div className="card p-4">
                    <h5 className="fw-500 mb-3">Role Assignment</h5>

                    <div className="mb-3">
                    <label for="selectUser" className="form-label">Select User</label>
                    <select id="selectUser" className="form-select">
                        <option selected>Select a user...</option>
                        <option value="1">John Doe</option>
                        <option value="2">Jane Smith</option>
                        <option value="3">Michael Brown</option>
                    </select>
                    </div>

                    <div className="mb-3">
                    <label for="assignRole" className="form-label">Assign Role</label>
                    <select id="assignRole" className="form-select">
                        <option selected>Select a role...</option>
                        <option value="1">Super Admin</option>
                        <option value="2">Event Manager</option>
                        <option value="3">Committee Head</option>
                    </select>
                    </div>

                    <button className="btn btn-primary w-100">Assign Role</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default RolePermission;
