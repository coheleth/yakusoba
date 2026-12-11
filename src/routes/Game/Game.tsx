import { useState } from "react";
import { Outlet } from "react-router";
import Dashboard from "@/components/Dashboard/Dashboard";
import Button from "@/components/Button/Button";
import YakuFormedModal from "@/components/YakuFormedModal/YakuFormedModal";

import styles from "./Game.module.scss";
import { useAppSelector } from "@/features/hooks";

function Game() {
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const player = useAppSelector((state) => state.match.playerTurn) + 1;
  const pileTurn = useAppSelector((state) => state.match.pileTurn);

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
            Open Dashboard
          </Button>
          <div>
            <h3>Player {player}'s Turn</h3>
            <span>
              {pileTurn
                ? "Play a Card from the Pile"
                : "Play a Card from Your Hand"}
            </span>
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
