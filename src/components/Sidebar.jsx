import React, { useEffect } from "react";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom"; // ✅ fixed import

const Sidebar = ({ collapse }) => {
  useEffect(() => {}, [collapse]);

  return (
    <div
      id="sidebar"
      className={
        collapse == true
          ? "bg-light sidebar p-3 collapsed"
          : "bg-light sidebar p-3"
      }
    >
      <div className="logo d-flex align-items-center mb-4">
        <img src={Logo} alt="logo" />
        <h5 className="fw-500 ms-2 logo-name">Event Management</h5>
      </div>

      <nav className="nav flex-column">
        <Link to="/" className="nav-link active">
          <i className="bi bi-speedometer2 me-2"></i>
          <span className="page_name">Dashboard</span>
        </Link>

        <Link to="/viewqr" className="nav-link d-flex justify-content-between">
          <span>
            <i className="bi bi-qr-code-scan me-2"></i>
            <span className="page_name">View QR</span>
          </span>
          <i className="bi bi-chevron-right"></i>
        </Link>

        <div className="mt-4">
          <h6 className="text-muted small">User Management</h6>
          <Link
            to="/manageuser"
            className="nav-link d-flex justify-content-between"
          >
            <span>
              <i className="bi bi-people me-2"></i>
              <span className="page_name">Manage Users</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </Link>
        </div>

        <div className="mt-4">
          <h6 className="text-muted small">Event Management</h6>
          <Link to="/event" className="nav-link d-flex justify-content-between">
            <span>
              <i className="bi bi-calendar me-2"></i>
              <span className="page_name">Event</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </Link>
        </div>

        <div className="mt-4">
          <h6 className="text-muted small">Volunteer Management</h6>
          <Link
            to="/volunteer"
            className="nav-link d-flex justify-content-between"
          >
            <span>
              <i className="bi bi-person-heart text-muted me-2"></i>
              <span className="page_name">View Volunteer</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </Link>
        </div>

        <div className="mt-4">
          <h6 className="text-muted small">Scan</h6>
          <Link to="/scan" className="nav-link d-flex justify-content-between">
            <span>
              <i className="bi bi-qr-code-scan me-2"></i>
              <span className="page_name">Start Scanning</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </Link>
        </div>

        <div className="mt-4">
          <h6 className="text-muted small text-primary">Role</h6>
          <Link
            to="/rolepermissions"
            className="nav-link d-flex justify-content-between"
          >
            <span>
              <i className="bi bi-shield-lock me-2"></i>
              <span className="page_name">Role & Permissions</span>
            </span>
            <i className="bi bi-chevron-right"></i>
          </Link>
        </div>

        <div className="mt-4 ">
          <a
            className="nav-link collapsed d-flex justify-content-between"
            href="#"
            data-bs-toggle="collapse"
            data-bs-target="#collapsePages"
            aria-expanded="false"
            aria-controls="collapsePages"
          >
            <span>Pages</span>
            <i className="bi bi-chevron-down"></i>
          </a>
          <div
            id="collapsePages"
            className="collapse"
            aria-labelledby="headingPages"
            data-bs-parent="#accordionSidebar"
          >
            <ul type="none" className="py-2 collapse-inner rounded p-0 m-0">
              <li>
                <Link className="nav-link" to="/login">
                  <i className="bi bi-box-arrow-in-left me-2"></i>
                  <span className="page_name">Login</span>
                </Link>
              </li>
              <li>
                <Link className="nav-link" to="/register">
                  <i className="bi bi-r-circle me-2"></i>
                  <span className="page_name">Register</span>
                </Link>
              </li>
              <li>
                <Link className="nav-link" to="/forgotpassword">
                  <i className="bi bi-sourceforge me-2"></i>
                  <span className="page_name">Forgot Password</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
