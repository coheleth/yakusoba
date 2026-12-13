import { useState } from "react";
import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";

import Dashboard from "@/components/Dashboard/Dashboard";
import Button from "@/components/Button/Button";
import YakuFormedModal from "@/components/YakuFormedModal/YakuFormedModal";

import styles from "./Game.module.scss";

function Game() {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const player = useAppSelector((state) => state.match.playerTurn) + 1;
  const pileTurn = useAppSelector((state) => state.match.pileTurn);

  const { t } = useTranslation();

  const handleOpenDashboard = () => {
    setDashboardOpen(true);
  };

  const handleCloseDashboard = () => {
    setDashboardOpen(false);
  };

  return (
    <main className={styles.main}>
      <YakuFormedModal />
      <div
        className={[styles.dashboard, dashboardOpen && styles.open].join(" ")}
      >
        <Dashboard onClose={handleCloseDashboard} />
      </div>
      <div className={styles.panel}>
        <div className={styles.topBar}>
          <Button onClick={handleOpenDashboard} fillWidth>
            {t("game.open_dashboard")}
          </Button>
          <div>
            <h3>{t("game.player_turn", { player })}</h3>
            <span>{pileTurn ? t("game.from_pile") : t("game.from_hand")}</span>
          </div>
        </div>
        <div className={styles.panelContents}>
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default Game;
