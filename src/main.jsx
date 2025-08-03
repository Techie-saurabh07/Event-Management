import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import './App.css';     // ✅ Correct if file is App.css
import './index.css';   // ✅ Correct if file is index.css


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
