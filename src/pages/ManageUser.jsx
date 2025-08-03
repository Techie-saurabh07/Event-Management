import React from "react";
import Table from "../components/Table";

const ManageUser = () => {
  return (
    <div className="p-lg-4 p-1 p-md-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 fw-500 text-dark">User Management</h1>
        <button className="btn btn-primary d-flex align-items-center gap-2">
          <i className="bi bi-plus-lg"></i>
          <span className="d-none d-sm-inline-block">Add User</span>
        </button>
      </div>

      <div className="card shadow-sm">
        <Table />
      </div>
    </div>
  );
};

export default ManageUser;
