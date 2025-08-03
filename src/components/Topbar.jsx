import React from "react";
import Profile from "../assets/undraw_profile_1.svg";
import Profile2 from "../assets/undraw_profile_2.svg";
import Profile3 from "../assets/undraw_profile_3.svg";
import User from "../assets/user.png";


const Topbar = ({ collapse, setCollapse }) => {
 

  return (
    <div className="navbar p-2 bg-white shadow-sm d-flex justify-content-between align-items-center gap-3">
      <button className="btn btn-light" onClick={() => setCollapse(!collapse)}>
        <i className="bi bi-list"></i>
      </button>

      <form className="search-box w-50 d-none d-lg-inline-block">
        <div className="input-group">
          <input
            type="text"
            className="form-control border-end-0"
            placeholder="Search Here"
          />
          <button
            className="btn btn-outline-secondary border-start-0 border-color-gray"
            type="button"
          >
            <i className="bi bi-search"></i>
          </button>
        </div>
      </form>

      <ul className="navbar-nav d-flex align-items-center gap-3">
        {/* Mobile Search */}
        <li className="nav-item dropdown no-arrow d-lg-none">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="searchDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
            <i className="bi bi-search"></i>
          </a>

          <div
            className="dropdown-menu dropdown-menu-right p-3 shadow animated--grow-in"
            aria-labelledby="searchDropdown"
          >
            <form className="form-inline mr-auto w-100 navbar-search">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control bg-light border-0 small"
                  placeholder="Search for..."
                  aria-label="Search"
                  aria-describedby="basic-addon2"
                />
                <div className="input-group-append">
                  <button className="btn btn-primary" type="button">
                    <i className="bi bi-search"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </li>

        {/* Alerts */}
        <li className="nav-item dropdown position-relative">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="alertsDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="bi bi-bell fs-5"></i>
            <span className="badge bg-danger badge-counter">3+</span>
          </a>
          <div
            className="dropdown-menu dropdown-menu-end shadow animated--grow-in"
            aria-labelledby="alertsDropdown"
          >
            <h6 className="dropdown-header">Alerts Center</h6>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="me-3">
                <div className="icon-circle bg-primary">
                  <i className="bi bi-file-earmark-text text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-muted">December 12, 2019</div>
                <span className="fw-bold">
                  A new monthly report is ready to download!
                </span>
              </div>
            </a>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="me-3">
                <div className="icon-circle bg-success">
                  <i className="bi bi-currency-dollar text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-muted">December 7, 2019</div>
                $290.29 has been deposited into your account!
              </div>
            </a>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="me-3">
                <div className="icon-circle bg-warning">
                  <i className="bi bi-exclamation-triangle-fill text-white"></i>
                </div>
              </div>
              <div>
                <div className="small text-muted">December 2, 2019</div>
                Spending Alert: We've noticed unusually high spending for your
                account.
              </div>
            </a>

            <a className="dropdown-item text-center small text-muted" href="#">
              Show All Alerts
            </a>
          </div>
        </li>

        {/* Messages */}
        <li className="nav-item dropdown position-relative">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="messagesDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="bi bi-envelope fs-5"></i>
            <span className="badge bg-danger badge-counter">7</span>
          </a>
          <div
            className="dropdown-menu dropdown-menu-end shadow animated--grow-in"
            aria-labelledby="messagesDropdown"
          >
            <h6 className="dropdown-header">Message Center</h6>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="dropdown-list-image me-3 position-relative">
                <img
                  className="rounded-circle"
                  src={Profile}
                  alt="..."
                  width="40"
                  height="40"
                />
                <div
                  className="status-indicator bg-success position-absolute bottom-0 end-0 rounded-circle"
                  style={{ width: "10px", height: "10px" }}
                ></div>
              </div>
              <div className="fw-bold">
                <div className="text-truncate">
                  Hi there! I am wondering if you can help me with a problem
                  I've been having.
                </div>
                <div className="small text-muted">Emily Fowler · 58m</div>
              </div>
            </a>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="dropdown-list-image me-3 position-relative">
                <img
                  className="rounded-circle"
                  src={Profile2}
                  alt="..."
                  width="40"
                  height="40"
                />
                <div
                  className="status-indicator position-absolute bottom-0 end-0 rounded-circle bg-secondary"
                  style={{ width: "10px", height: "10px" }}
                ></div>
              </div>
              <div>
                <div className="text-truncate">
                  I have the photos that you ordered last month, how would you
                  like them sent to you?
                </div>
                <div className="small text-muted">Jae Chun · 1d</div>
              </div>
            </a>

            <a className="dropdown-item d-flex align-items-center" href="#">
              <div className="dropdown-list-image me-3 position-relative">
                <img
                  className="rounded-circle"
                  src={Profile3}
                  alt="..."
                  width="40"
                  height="40"
                />
                <div
                  className="status-indicator bg-warning position-absolute bottom-0 end-0 rounded-circle"
                  style={{ width: "10px", height: "10px" }}
                ></div>
              </div>
              <div>
                <div className="text-truncate">
                  Last month's report looks great, I am very happy with the
                  progress so far, keep up the good work!
                </div>
                <div className="small text-muted">Morgan Alvarez · 2d</div>
              </div>
            </a>
            <a className="dropdown-item text-center small text-muted" href="#">
              Read More Messages
            </a>
          </div>
        </li>

       

        {/* User Profile */}
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle d-flex align-items-center"
            href="#"
            id="userDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span className="me-2 d-none d-lg-inline text-gray-600 small">
              Douglas McGee
            </span>
            <img
              className="rounded-circle"
              src={User}
              alt="profile"
              width="40"
            />
          </a>
          <ul
            className="dropdown-menu dropdown-menu-end shadow"
            aria-labelledby="userDropdown"
          >
            <li>
              <a className="dropdown-item" href="#">
                <i className="bi bi-person"></i> Profile
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                <i className="bi bi-gear"></i> Settings
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                <i className="bi bi-list"></i> Activity Log
              </a>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <a className="dropdown-item" href="#">
                <i className="bi bi-box-arrow-right"></i> Logout
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Topbar;
