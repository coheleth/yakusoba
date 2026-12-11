import { useEffect, useRef, useState } from "react";
import type { Yaku } from "@/features/types";
import {
  callKoiKoi,
  winRound,
  type NewYakuDetail,
} from "@/features/game-logic/mainLogic";
import Modal from "@/components/Modal/Modal";
import Button from "@/components/Button/Button";

import styles from "./YakuFormedModal.module.scss";

function YakuFormedModal() {
  const [player, setPlayer] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [playerYaku, setPlayerYaku] = useState<Yaku[]>([]);
  const [sevenOrMore, setSevenOrMore] = useState<boolean>(false);
  const [otherPlayerKoiKoi, setOtherPlayerKoiKoi] = useState<boolean>(false);
  const yakuFormedModalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleNewYaku = (e: CustomEvent<NewYakuDetail>) => {
      setPlayerYaku(e.detail.yaku);
      setPlayer(e.detail.player);
      setScore(e.detail.score);
      setSevenOrMore(e.detail.sevenOrMore);
      setOtherPlayerKoiKoi(e.detail.otherPlayerKoiKoi);
      yakuFormedModalRef.current?.showModal();
    };

    document.addEventListener("app:newYaku", handleNewYaku as EventListener);

    return () =>
      document.removeEventListener(
        "app:newYaku",
        handleNewYaku as EventListener,
      );
  });

  const handleKoiKoi = () => {
    yakuFormedModalRef.current?.close();
    callKoiKoi(player);
  };

  const handleEndRound = () => {
    yakuFormedModalRef.current?.close();
    winRound(player);
  };

  return (
    <Modal ref={yakuFormedModalRef} className={styles.yakuFormedModal}>
      <h2>Player {player + 1} Has Formed a New Yaku</h2>
      <table className={styles.scoreTable}>
        <thead>
          <tr>
            <th>Yaku</th>
            <th className={styles.center}>Points</th>
          </tr>
        </thead>
        <tbody>
          {playerYaku.map((yaku) => (
            <tr key={yaku.name}>
              <td>{yaku.name}</td>
              <td className={styles.center}>
                {yaku.score}
                {(yaku.bonus ?? 0) > 0 && ` +${yaku.bonus}`}
              </td>
            </tr>
          ))}

          {sevenOrMore && (
            <tr>
              <td>7 points or more</td>
              <td className={styles.center}>x2</td>
            </tr>
          )}

          {otherPlayerKoiKoi && (
            <tr>
              <td>Opponent called koi-koi</td>
              <td className={styles.center}>x2</td>
            </tr>
          )}

          <tr className={styles.totalRow}>
            <td>Total:</td>
            <td className={styles.center}>{score}</td>
          </tr>
        </tbody>
      </table>
      <div className={styles.actions}>
        <Button onClick={handleKoiKoi}>Koi-Koi</Button>
        <Button onClick={handleEndRound}>End Round</Button>
      </div>
    </Modal>
  );
}

export default YakuFormedModal;
