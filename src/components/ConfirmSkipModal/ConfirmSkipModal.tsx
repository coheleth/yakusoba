import { useRef } from "react";
import { proceed } from "@/features/game-logic/mainLogic";
import Button from "@/components/Button/Button";
import Modal from "@/components/Modal/Modal";

import styles from "./ConfirmSkipModal.module.scss";

function ConfirmSkipModal() {
  const confirmSkipModalRef = useRef<HTMLDialogElement>(null);

  const handleOpenModal = () => {
    confirmSkipModalRef.current?.showModal();
  };

  const handleConfirmSkip = () => {
    confirmSkipModalRef.current?.close();
    proceed;
  };

  const handleCancelSkip = () => {
    confirmSkipModalRef.current?.close();
  };

  return (
    <>
      <Button onClick={handleOpenModal}>Skip Capture</Button>
      <Modal ref={confirmSkipModalRef}>
        <h3>Skip Capture?</h3>
        <div className={styles.actions}>
          <Button onClick={handleConfirmSkip}>Skip</Button>
          <Button onClick={handleCancelSkip} primary>
            Cancel
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default ConfirmSkipModal;
