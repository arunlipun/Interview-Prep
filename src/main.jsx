import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { KnowledgeProvider } from "./context/KnowledgeContext.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <KnowledgeProvider>
        <App />
      </KnowledgeProvider>
    </BrowserRouter>
  </StrictMode>
);