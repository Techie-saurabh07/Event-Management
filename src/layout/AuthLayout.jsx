import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  const [collapse, setCollapse] = useState(false);
  return (
    <div className="d-flex">
      <Sidebar collapse={collapse}/>
      <div
        id="content"
        className={collapse == true ? "content expanded" : "content"}
      >
        <Topbar setCollapse={setCollapse} collapse={collapse} />
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
