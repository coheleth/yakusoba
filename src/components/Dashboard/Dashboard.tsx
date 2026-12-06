import Button from "@/components/Button/Button";
import styles from "./Dashboard.module.scss";
import { useAppSelector } from "@/features/hooks";
import PlayerView from "../PlayerView/PlayerView";

interface DashboardProps {
  onClose?: Function;
}

function Dashboard({ onClose }: DashboardProps) {
  const round = useAppSelector((state) => state.match.round);
  const maxRounds = useAppSelector((state) => state.rules.rounds);
  const playerTurn = useAppSelector((state) => state.match.playerTurn);
  const pileTurn = useAppSelector((state) => state.match.pileTurn);

  const handleClose = () => {
    onClose?.();
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.closeButton}>
        <Button primary fillWidth onClick={handleClose}>
          Back to Game
        </Button>
      </div>
      <div className={styles.heading}>
        Round {round + 1} of {maxRounds}
        <h1>Player {playerTurn + 1}'s Turn</h1>
        {pileTurn ? "Play a card from the pile." : "Play a card from your hand"}
      </div>
      <div className={styles.playerViewContainer}>
        <PlayerView player={0} />
        <PlayerView player={1} />
      </div>
    </div>
  );
}

export default Dashboard;
