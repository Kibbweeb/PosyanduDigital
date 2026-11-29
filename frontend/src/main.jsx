import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";
import { ChildProvider } from "./context/ChildContext";

import { seedDummyData, resetDummyData } from './utils/seedDummy'
import { seedPuskesmasDummy, resetPuskesmasDummy, seedInformationDummy, seedParentAccounts } from './utils/seedPuskesmasDummy'

if (import.meta.env.DEV) {
  seedDummyData()
  seedPuskesmasDummy()
  seedParentAccounts()
  seedInformationDummy()
  window.resetDummyData = resetDummyData
  window.resetPuskesmasDummy = resetPuskesmasDummy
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
