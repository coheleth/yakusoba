import { useEffect } from "react";
import { Route, Routes } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";

import Layout from "@/routes/Layout/Layout";
import Home from "@/routes/Home/Home";
import Game from "@/routes/Game/Game";
import RoundStart from "@/routes/RoundStart/RoundStart";
import MonthSelector from "@/routes/MonthSelector/MonthSelector";
import FudaSelector from "@/routes/FudaSelector/FudaSelector";
import GameOver from "@/routes/GameOver/GameOver";

function App() {
  const { t } = useTranslation();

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
    <>
      <title>{t("general.title_long")}</title>
      <meta name="description" content={t("general.description")} />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="round-start" element={<RoundStart />} />
          <Route path="game" element={<Game />}>
            <Route index element={<MonthSelector />} />
            <Route path=":month" element={<FudaSelector />} />
          </Route>
          <Route path="game-over" element={<GameOver />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
