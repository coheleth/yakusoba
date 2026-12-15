import { useRef } from "react";
import { useTranslation } from "react-i18next";

import type { Fuda } from "@/features/types";
import { useAppSelector } from "@/features/hooks";
import { getOtherPlayer } from "@/features/game-logic/utils";
import SmallFudaFront from "@/assets/small_fuda_front.png";
import SmallFudaBack from "@/assets/small_fuda_back.png";

import YakuHintModal from "@/components/YakuHintModal/YakuHintModal";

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
  disabled?: boolean;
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
  disabled = false,
}: YakuDisplayProps) {
  const { t } = useTranslation();

  const hintModalRef = useRef<HTMLDialogElement>(null);

  const showAllYaku = useAppSelector((state) => state.rules.showAllYaku);

  const playerFuda = capturedFuda[player];
  const opponentFuda = capturedFuda[getOtherPlayer(player)];
  const fudaCount = yakuFuda.length;
  const maxOpponentFuda = fudaCount - target;

  const playerYakuFuda = yakuFuda.filter((fuda) =>
    playerFuda.includes(fuda),
  ).length;

  let bonus = 0;
  let possible = !disabled;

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

  const handleOpenHintModal = () => {
    hintModalRef.current?.showModal();
  };

  const pointsText = `${points}${bonus > 0 ? ` +${bonus}` : ""}`;

  if (possible && (playerYakuFuda >= min || showAllYaku)) {
    return (
      <>
        <YakuHintModal
          name={name}
          fuda={yakuFuda}
          player={player}
          exact={exact}
          target={target}
          ref={hintModalRef}
        />
        <button
          className={styles.yakuDisplay}
          onClick={handleOpenHintModal}
          aria-label={t("yaku_display.yaku_hint", { yaku: t(name) })}
        >
          <span>{name}</span>
          <span>{t("yaku_display.points", { points: pointsText })}</span>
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
        </button>
      </>
    );
  }
}

export default YakuDisplay;
