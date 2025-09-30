import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // since you have index.css, not styles.css

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
