// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthLayout from "./layout/AuthLayout";
import Dashboard from "./pages/Dashboard";
import Event from "./pages/Event";
import ManageUser from "./pages/ManageUser";
import Volunteer from "./pages/Volunteer";
import Scan from "./pages/Scan";
import RolePermission from "./pages/RolePermission";
import ViewQR from "./pages/ViewQR";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";


import "./index.css";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/viewqr" element={<ViewQR />} />
          <Route path="/manageuser" element={<ManageUser />} />
          <Route path="/event" element={<Event />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/rolepermissions" element={<RolePermission />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
