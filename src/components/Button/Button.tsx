import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  primary?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({ children, primary = false, onClick }: ButtonProps) {
  const classes = [styles.button, primary && styles.primary].join(" ");
  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
