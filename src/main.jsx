import React from "react";

import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./styles/layout.css";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/home.css";
import "./styles/events.css";
import "./styles/event-details.css";
import "./styles/create-event.css";
import "./styles/about.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
