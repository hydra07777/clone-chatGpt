import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

if (!localStorage.getItem("theme")) {
  document.body.setAttribute("data-theme", "dark");
  localStorage.setItem("theme", "dark");
} else {
  const theme = localStorage.getItem("theme") || "dark";
  document.body.setAttribute("data-theme", theme);
}

root.render(<App />);
