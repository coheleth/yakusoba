import { useAppSelector } from "@/features/hooks";
import styles from "./PlayerView.module.scss";
import YakuDisplay from "../YakuDisplay/YakuDisplay";
import * as yaku from "@/features/yaku";

interface PlayerViewProps {
  player: number;
}

function PlayerView({ player }: PlayerViewProps) {
  const score = useAppSelector((state) => state.players[player].score);
  const capturedFuda = [
    useAppSelector((state) => state.players[0].fuda),
    useAppSelector((state) => state.players[1].fuda),
  ];

  let totalScore = 0;
  if (score.length > 0) {
    totalScore = score.reduce((a, b) => a + b);
  }

  return (
    <div className={styles.playerView}>
      <div className={styles.playerCard}>
        <h2>Player {player + 1}</h2>
        <div>
          <span>Score:</span>
          <span>{totalScore}</span>
        </div>
      </div>
      <YakuDisplay
        name="Five Brights"
        points={15}
        yakuFuda={yaku.rainyBrights}
        player={player}
        capturedFuda={capturedFuda}
        target={5}
        exact
      />
      <YakuDisplay
        name="Four Brights"
        points={8}
        yakuFuda={yaku.brights}
        player={player}
        capturedFuda={capturedFuda}
        target={4}
      />
      {capturedFuda[player].includes(yaku.rainMan) && (
        <YakuDisplay
          name="Four Rainy Brights"
          points={7}
          yakuFuda={yaku.rainyBrights}
          player={player}
          capturedFuda={capturedFuda}
          target={4}
        />
      )}
      <YakuDisplay
        name="Three Brights"
        points={6}
        yakuFuda={yaku.brights}
        player={player}
        capturedFuda={capturedFuda}
        target={3}
      />
    </div>
  );
}

export default PlayerView;
