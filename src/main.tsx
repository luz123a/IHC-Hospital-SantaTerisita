import React from "react";
import ReactDOM from "react-dom/client";
import App from "./AccessibleApp";
import "./index.css";
import "./navigation-updates.css";

if (new URLSearchParams(window.location.search).get("audit") === "blur") {
  document.documentElement.classList.add("blur-audit");
}

if (new URLSearchParams(window.location.search).get("grid") === "show") {
  document.documentElement.classList.add("grid-audit");
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
