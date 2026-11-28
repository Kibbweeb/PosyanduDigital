import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";
import { ChildProvider } from "./context/ChildContext";

import { seedDummyData, resetDummyData } from './utils/seedDummy'

if (import.meta.env.DEV) {
  seedDummyData()
  window.resetDummyData = resetDummyData // untuk dipanggil dari Console
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ChildProvider>
          <App />
        </ChildProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
