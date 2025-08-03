import React, { useState } from "react";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
    // Here, you can add API call to send reset link
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box shadow-lg p-5 rounded bg-white">
        <h2 className="text-center mb-4 text-decoration-underline text-primary">
          Forgot Password
        </h2>
        <form onSubmit={handleReset}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Enter your registered email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Send Reset Link
          </button>
        </form>

        <p className="text-center mt-3">
          <a href="/login" className="text-primary text-decoration-underline">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
