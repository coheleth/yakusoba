import styles from "./Modal.module.scss";

interface ModalProps {
  ref?: React.Ref<HTMLDialogElement>;
  children?: React.ReactNode;
  closedByAny?: boolean;
  className?: string;
}

function Modal({ ref, closedByAny = false, className, children }: ModalProps) {
  return (
    <dialog
      ref={ref}
      className={styles.modal}
      closedby={closedByAny ? "any" : "closerequest"}
    >
      <div className={[styles.contents, className].join(" ")}>{children}</div>
    </dialog>
  );
}

export default Modal;
