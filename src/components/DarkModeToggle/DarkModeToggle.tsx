import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";

import styles from "./DarkModeToggle.module.scss";

function DarkModeToggle() {
  const iconSize = 24;

  return (
    <label className={styles.darkModeSwitch}>
      <input type="checkbox" name="toggle-dark-mode" />
      <span className={styles.dark}>
        <MdDarkMode size={iconSize} />
      </span>
      <span className={styles.light}>
        <MdLightMode size={iconSize} />
      </span>
    </label>
  );
}

export default DarkModeToggle;
