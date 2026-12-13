import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { proceed } from "@/features/game-logic/mainLogic";

import Button from "@/components/Button/Button";
import Modal from "@/components/Modal/Modal";

import styles from "./ConfirmSkipModal.module.scss";

function ConfirmSkipModal() {
  const { t } = useTranslation();

  const confirmSkipModalRef = useRef<HTMLDialogElement>(null);

  const handleOpenModal = () => {
    confirmSkipModalRef.current?.showModal();
  };

  const handleConfirmSkip = () => {
    confirmSkipModalRef.current?.close();
    proceed();
  };

  const handleCancelSkip = () => {
    confirmSkipModalRef.current?.close();
  };

  return (
    <>
      <Button onClick={handleOpenModal}>{t("month_selector.skip")}</Button>
      <Modal ref={confirmSkipModalRef}>
        <h3>{t("month_selector.skip_dialog")}</h3>
        <div className={styles.actions}>
          <Button onClick={handleConfirmSkip}>
            {t("month_selector.confirm_skip")}
          </Button>
          <Button onClick={handleCancelSkip} primary>
            {t("month_selector.cancel_skip")}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default ConfirmSkipModal;
