import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { mergeRefs } from "react-merge-refs";

import type { Fuda } from "@/features/types";
import { useAppSelector } from "@/features/hooks";
import { getOtherPlayer } from "@/features/game-logic/utils";

import Modal from "@/components/Modal/Modal";
import FudaDisplay from "@/components/FudaDisplay/FudaDisplay";
import Button from "@/components/Button/Button";

import styles from "./YakuHintModal.module.scss";

interface YakuHintModalProps {
  name: string;
  fuda: Fuda[];
  exact?: boolean;
  target: number;
  player: number;
  ref?: React.Ref<HTMLDialogElement>;
}

function YakuHintModal({
  name,
  fuda,
  exact = false,
  target,
  player,
  ref,
}: YakuHintModalProps) {
  const { t } = useTranslation();

  const localRef = useRef<HTMLDialogElement>(null);

  const playerFuda = useAppSelector((state) => state.players[player].fuda);
  const opponentFuda = useAppSelector(
    (state) => state.players[getOtherPlayer(player)].fuda,
  );

  const handleClose = () => {
    localRef.current?.close();
  };

  return (
    <Modal
      ref={mergeRefs([ref, localRef])}
      closedByAny
      className={styles.yakuHintModal}
    >
      <h2>{t(name)}</h2>
      <span>
        {exact
          ? t("yaku_hint_modal.hint_exact")
          : t("yaku_hint_modal.hint_target", { target })}
      </span>
      <div className={styles.fudaList}>
        {fuda.map((fuda) => (
          <FudaDisplay
            key={fuda.filename}
            fuda={fuda}
            checked={playerFuda.includes(fuda)}
            disabled={opponentFuda.includes(fuda)}
          />
        ))}
      </div>
      <Button onClick={handleClose}>{t("yaku_hint_modal.button_close")}</Button>
    </Modal>
  );
}

export default YakuHintModal;
