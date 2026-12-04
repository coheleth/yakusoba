import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import styles from "./DarkModeToggle.module.scss";

function DarkModeToggle() {
  return (
    <label className={styles.darkModeSwitch}>
      <input type="checkbox" name="toggle-dark-mode" />
      <span className={styles.dark}>
        <DarkModeIcon />
      </span>
      <span className={styles.light}>
        <LightModeIcon />
      </span>
    </label>
  );
}

export default DarkModeToggle;
