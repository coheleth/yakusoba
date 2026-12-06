import type { Fuda } from "@/features/types";
import { getOtherPlayer } from "@/features/game-logic/mainLogic";

import styles from "./YakuDisplay.module.scss";

interface YakuDisplayProps {
  name: string;
  points: number;
  yakuFuda: Fuda[];
  player: number;
  capturedFuda: Fuda[][];
  target: number;
  exact?: boolean;
}

function YakuDisplay({
  name,
  points,
  yakuFuda,
  player,
  capturedFuda,
  target,
  exact = false,
}: YakuDisplayProps) {
  const playerFuda = capturedFuda[player];
  const opponentFuda = capturedFuda[getOtherPlayer(player)];
  const fudaCount = yakuFuda.length;
  const maxOpponentFuda = fudaCount - target;

  const playerYakuFuda = yakuFuda.filter((fuda) =>
    playerFuda.includes(fuda),
  ).length;

  let possible = true;

  if (exact && opponentFuda.some((fuda) => yakuFuda.includes(fuda))) {
    possible = false;
  }

  if (
    opponentFuda.filter((fuda) => yakuFuda.includes(fuda)).length >
    maxOpponentFuda
  ) {
    possible = false;
  }

  if (possible && playerYakuFuda > 0) {
    return (
      <div className={styles.yakuDisplay}>
        <span>{name}</span>
        <span>Points: {points}</span>
        <span>
          {playerYakuFuda}/{fudaCount}
        </span>
      </div>
    );
  }
}

export default YakuDisplay;
