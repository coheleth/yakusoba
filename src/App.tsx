import { useEffect } from "react";
import { Route, Routes } from "react-router";

import { useAppSelector } from "@/features/hooks";

import Layout from "@/routes/Layout/Layout";
import Home from "@/routes/Home/Home";
import Game from "@/routes/Game/Game";
import RoundStart from "@/routes/RoundStart/RoundStart";
import MonthSelector from "./routes/MonthSelector/MonthSelector";
import FudaSelector from "./routes/FudaSelector/FudaSelector";

function App() {
  const matchStarted = useAppSelector((state) => state.match.started);

  const confirmQuit = (e: BeforeUnloadEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (matchStarted) {
      window.addEventListener("beforeunload", confirmQuit);
    } else {
      window.removeEventListener("beforeunload", confirmQuit);
    }
  }, [matchStarted]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="round-start" element={<RoundStart />} />
        <Route path="game" element={<Game />}>
          <Route index element={<MonthSelector />} />
          <Route path=":month" element={<FudaSelector />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
