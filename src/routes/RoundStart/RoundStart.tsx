import { useNavigate } from "react-router";
import { useAppSelector } from "@/features/hooks";
import Button from "@/components/Button/Button";

import styles from "./RoundStart.module.scss";

function GameStart() {
  const navigate = useNavigate();
  const round = useAppSelector((state) => state.match.round);
  const maxRounds = useAppSelector((state) => state.rules.rounds);
  const playerTurn = useAppSelector((state) => state.match.playerTurn);

  const handleStart = () => {
    navigate("/game");
  };

  return (
    <div className={styles.roundStart}>
      <h1>
        Round {round + 1}&nbsp;of&nbsp;{maxRounds}
      </h1>
      <span>Player {playerTurn + 1} Starts</span>
      <Button primary onClick={handleStart}>
        Start
      </Button>
    </div>
  );
}
export default GameStart;
