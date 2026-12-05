import DarkModeToggle from "@/components/DarkModeToggle/DarkModeToggle";

import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      <span>YakuSoba</span>
      <DarkModeToggle />
    </header>
  );
}

export default Header;
