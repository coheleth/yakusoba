import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";

import Button from "@/components/Button/Button";
import PlayerView from "@/components/PlayerView/PlayerView";

import styles from "./Dashboard.module.scss";

interface DashboardProps {
  onClose?: Function;
}

function Dashboard({ onClose }: DashboardProps) {
  const { t } = useTranslation();

  const round = useAppSelector((state) => state.match.round) + 1;
  const maxRounds = useAppSelector((state) => state.rules.rounds);
  const player = useAppSelector((state) => state.match.playerTurn) + 1;
  const pileTurn = useAppSelector((state) => state.match.pileTurn);

  const handleClose = () => {
    onClose?.();
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.closeButton}>
        <Button primary fillWidth onClick={handleClose}>
          {t("dashboard.close_dashboard")}
        </Button>
      </div>
      <div className={styles.heading}>
        <span>{t("dashboard.round", { round, maxRounds })}</span>
        <h1>{t("dashboard.player_turn", { player })}</h1>
        <span>
          {pileTurn ? t("dashboard.from_pile") : t("dashboard.from_hand")}
        </span>
      </div>
      <div className={styles.playerViewContainer}>
        <PlayerView player={0} />
        <PlayerView player={1} />
      </div>
      <div className={styles.yakuHintInfo}>{t("dashboard.yaku_hint_info")}</div>
    </div>
  );
}

export default Dashboard;
