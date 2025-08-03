/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { data } from "../data";
import "./Table.css";

const Table = () => {
  const columns = [
    { data: "ID" },
    { data: "First_name" },
    { data: "Last_name" },
    { data: "Email" },
    { data: "Role" },
    { data: "Gender" },
  ];

  const [userData, setUserData] = useState(data);
  const [perPageRecord, setPerPageRecord] = useState(10);
  const [currentpage, setCurrentPage] = useState(1);
  const [pgbtn, setPgbtn] = useState([]);
  const [visiblePageRange, setVisiblePageRange] = useState({start: 1,
    end: 5,
  });
  const [selectedRow, setSelectedRow] = useState(null);


  const handleSearch = (v) => {
    let res = data.filter((item) =>
      item.first_name.toLowerCase().includes(v.toLowerCase())
    );
    setUserData(res);
  };

  const PaginationBtn = () => {
    const totalPages = Math.ceil(data.length / perPageRecord);
    let btn = [];
    for (let i = 1; i <= totalPages; i++) {
      btn.push(i);
    }
    setPgbtn(btn);
  };

  const handlePagination = () => {
    const last = currentpage * perPageRecord;
    const first = last - perPageRecord;
    setUserData(data.slice(first, last));
  };

  useEffect(() => {
    PaginationBtn();
    handlePagination();
  }, [currentpage, perPageRecord]);

  return (
    <>
      {/* Search & Filter */}
      <div className="d-flex align-items-center gap-3 flex-wrap w-80 m-4">
        {/* Search Bar */}
        <div className="position-relative flex-grow-1">
          <input
            type="text"
            className="form-control pe-5"
            placeholder="Search users..."
            onChange={(e) => handleSearch(e.target.value)}
          />
          <i
            className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3 text-muted"
            style={{ pointerEvents: "none" }}
          ></i>
        </div>

        {/* Dropdown */}
        <select
          className="form-select w-auto"
          onChange={(e) => {
            setPerPageRecord(Number(e.target.value));
            setCurrentPage(1);
            setVisiblePageRange({ start: 1, end: 5 });
          }}
        >
          <option value="10">10</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
        </select>

        {/* Filter Button */}
        <button className="btn btn-outline-secondary d-flex align-items-center gap-2">
          <i className="bi bi-funnel-fill"></i>
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="table-wrapper p-4 dropdown-event-options">
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle mb-0">
            <thead>
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx}>{col.data.replace("_", " ")}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {userData.map((item, idx) => (
                <tr
                  key={idx}
                  className={selectedRow === idx ? "table-active-row" : ""}
                  onClick={() => setSelectedRow(idx)}
                >
                  <td>{item.id}</td>
                  <td>{item.first_name}</td>
                  <td>{item.last_name}</td>
                  <td>{item.email}</td>
                  <td>{item.role}</td>
                  <td>{item.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-buttons mt-5 mb-5 gap-3">
          <button
            className="btn"
            disabled={currentpage === 1}
            onClick={() => {
              const newPage = currentpage - 1;
              setCurrentPage(newPage);
              if (newPage < visiblePageRange.start) {
                setVisiblePageRange((prev) => ({
                  start: prev.start - 1,
                  end: prev.end - 1,
                }));
              }
            }}
          >
            <i className="bi bi-chevron-left"></i> Prev
          </button>

          {pgbtn
            .filter(
              (page) =>
                page >= visiblePageRange.start && page <= visiblePageRange.end
            )
            .map((item) => (
              <button
                key={item}
                className={`btn ${item === currentpage ? "active" : ""}`}
                onClick={() => setCurrentPage(item)}
              >
                {item}
              </button>
            ))}

          <button
            className="btn"
            disabled={currentpage === pgbtn.length}
            onClick={() => {
              const newPage = currentpage + 1;
              setCurrentPage(newPage);
              if (newPage > visiblePageRange.end) {
                setVisiblePageRange((prev) => ({
                  start: prev.start + 1,
                  end: prev.end + 1,
                }));
              }
            }}
          >
            Next <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
    </>
  );
};

export default Table;
