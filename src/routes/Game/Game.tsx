import Dashboard from "@/components/Dashboard/Dashboard";
import { Outlet } from "react-router";

import styles from "./Game.module.scss";
import { useState } from "react";
import Button from "@/components/Button/Button";

function Game() {
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const handleOpenDashboard = () => {
    setDashboardOpen(true);
  };

  const handleCloseDashboard = () => {
    setDashboardOpen(false);
  };

  return (
    <main className={styles.main}>
      <div
        className={[styles.dashboard, dashboardOpen && styles.open].join(" ")}
      >
        <Dashboard onClose={handleCloseDashboard} />
      </div>
      <div className={styles.panel}>
        <div className={styles.openDashboardButton}>
          <Button onClick={handleOpenDashboard} fillWidth>
            Open Dashboard
          </Button>
        </div>
        <div className={styles.panelContents}>
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default Game;
