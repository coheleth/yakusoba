import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router";
import { Provider } from "react-redux";
import { store } from "@/features/store";
import { Navigator } from "@/features/game-logic/navigation.ts";
import "@/styles/index.scss";
import App from "@/App.tsx";
import "@/i18n";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <MemoryRouter>
        <Navigator />
        <App />
      </MemoryRouter>
    </Provider>
  </StrictMode>,
);
