import { loader } from "@monaco-editor/react";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/theme.css";
import "./styles/components.css";
import "./styles/global.css";
import "./styles/visualization.css";

import "./styles/workspace.css";

try {
  document.documentElement.dataset.theme = localStorage.getItem("algovizz-theme") === "dark" ? "dark" : "light";
} catch { document.documentElement.dataset.theme = "light"; }

loader.config({ paths: { vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.58.0/min/vs" } });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
