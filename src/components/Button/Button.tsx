import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  primary?: boolean;
  fillWidth?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({
  children,
  primary = false,
  fillWidth = false,
  onClick,
}: ButtonProps) {
  const classes = [
    styles.button,
    primary && styles.primary,
    fillWidth && styles.fillWidth,
  ].join(" ");
  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
