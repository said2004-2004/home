
import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/globals.css";
import AppRouter from "./AppRouter";
import { LanguageProvider } from "./context/LanguageContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  </React.StrictMode>
);
