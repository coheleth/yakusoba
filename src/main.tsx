import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router";
import { Navigator } from "@/features/game-logic/navigation.ts";
import "./index.scss";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MemoryRouter>
      <Navigator />
      <App />
    </MemoryRouter>
  </StrictMode>,
);
