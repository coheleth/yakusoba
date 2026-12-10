import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  primary?: boolean;
  fillWidth?: boolean;
  borderLess?: boolean;
  onClick?: Function;
  disabled?: boolean;
  className?: string;
}

function Button({
  children,
  primary = false,
  fillWidth = false,
  borderLess = false,
  onClick,
  disabled = false,
  className,
}: ButtonProps) {
  const classes = [
    styles.button,
    primary && styles.primary,
    fillWidth && styles.fillWidth,
    borderLess && styles.borderLess,
    disabled && styles.disabled,
    className,
  ].join(" ");

  const handleClick = () => {
    if (!disabled) {
      onClick?.();
    }
  };

  return (
    <button className={classes} onClick={handleClick}>
      {children}
    </button>
  );
}

export default Button;
