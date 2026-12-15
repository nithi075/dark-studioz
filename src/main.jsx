import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";

// MemoryRouter is only used for the single-file HTML preview (VITE_PREVIEW=1)
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter;
import "./styles/global.css";
import "./styles/forms.css"; // load global styles first
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router {...(import.meta.env.VITE_PREVIEW ? { initialEntries: [window.location.hash ? "/" + window.location.hash.slice(1) : "/"] } : {})}>
      <App />
    </Router>
  </React.StrictMode>
);
