import { useTranslation } from "react-i18next";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";

import styles from "./DarkModeToggle.module.scss";

function DarkModeToggle() {
  const { t } = useTranslation();

  const iconSize = 24;

  return (
    <label
      className={styles.darkModeSwitch}
      aria-label={t("general.hint_dark_mode")}
    >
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
