import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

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
      <h2>{t("yaku_formed_modal.title", { player: player + 1 })}</h2>
      <table className={styles.scoreTable}>
        <thead>
          <tr>
            <th>{t("yaku_formed_modal.label_yaku")}</th>
            <th className={styles.center}>
              {t("yaku_formed_modal.label_points")}
            </th>
          </tr>
        </thead>
        <tbody>
          {playerYaku.map((yaku) => (
            <tr key={yaku.name}>
              <td>{t(yaku.name)}</td>
              <td className={styles.center}>
                {yaku.score}
                {(yaku.bonus ?? 0) > 0 && ` +${yaku.bonus}`}
              </td>
            </tr>
          ))}

          {sevenOrMore && (
            <tr>
              <td>{t("yaku_formed_modal.bonus_seven")}</td>
              <td className={styles.center}>x2</td>
            </tr>
          )}

          {otherPlayerKoiKoi && (
            <tr>
              <td>{t("yaku_formed_modal.bonus_koi_koi")}</td>
              <td className={styles.center}>x2</td>
            </tr>
          )}

          <tr className={styles.totalRow}>
            <td>{t("yaku_formed_modal.label_total")}</td>
            <td className={styles.center}>{score}</td>
          </tr>
        </tbody>
      </table>
      <div className={styles.actions}>
        <Button onClick={handleKoiKoi}>
          {t("yaku_formed_modal.button_koi_koi")}
        </Button>
        <Button onClick={handleEndRound}>
          {t("yaku_formed_modal.button_end")}
        </Button>
      </div>
    </Modal>
  );
}

export default YakuFormedModal;
