import type { Fuda } from "@/features/types";
import { getOtherPlayer } from "@/features/game-logic/utils";
import SmallFudaFront from "@/assets/small_fuda_front.png";
import SmallFudaBack from "@/assets/small_fuda_back.png";

import styles from "./YakuDisplay.module.scss";

interface YakuDisplayProps {
  name: string;
  points: number;
  yakuFuda: Fuda[];
  bonusFuda?: Fuda[];
  player: number;
  capturedFuda: Fuda[][];
  target: number;
  exact?: boolean;
  min?: number;
}

function YakuDisplay({
  name,
  points,
  yakuFuda,
  player,
  capturedFuda,
  bonusFuda,
  target,
  exact = false,
  min = 1,
}: YakuDisplayProps) {
  const playerFuda = capturedFuda[player];
  const opponentFuda = capturedFuda[getOtherPlayer(player)];
  const fudaCount = yakuFuda.length;
  const maxOpponentFuda = fudaCount - target;

  const playerYakuFuda = yakuFuda.filter((fuda) =>
    playerFuda.includes(fuda),
  ).length;

  let bonus = 0;
  let possible = true;

  if (bonusFuda) {
    bonus = bonusFuda.filter(
      (fuda) => playerFuda.includes(fuda) && !yakuFuda.includes(fuda),
    ).length;
  }

  if (exact && opponentFuda.some((fuda) => yakuFuda.includes(fuda))) {
    possible = false;
  }

  if (
    opponentFuda.filter((fuda) => yakuFuda.includes(fuda)).length >
    maxOpponentFuda
  ) {
    possible = false;
  }

  if (possible && playerYakuFuda >= min) {
    return (
      <div className={styles.yakuDisplay}>
        <span>{name}</span>
        <span>
          Points: {points} {bonus > 0 && `+${bonus}`}
        </span>
        <div className={styles.line}>
          <div className={styles.cardMeter}>
            {Array.from({ length: playerYakuFuda }, (_v, k) => (
              <img src={SmallFudaFront} key={k} className={styles.cardIcon} />
            ))}
            {Array.from({ length: target - playerYakuFuda }, (_v, k) => (
              <img
                src={SmallFudaBack}
                key={playerYakuFuda + k}
                className={styles.cardIcon}
              />
            ))}
          </div>
          <span>
            {playerYakuFuda}/{target}
          </span>
        </div>
      </div>
    );
  }
}

export default YakuDisplay;
