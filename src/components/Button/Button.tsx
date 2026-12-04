import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  primary?: boolean;
}

function Button({ children, primary = false }: ButtonProps) {
  const classes = [styles.button, primary && styles.primary].join(" ");
  return <button className={classes}>{children}</button>;
}

export default Button;
