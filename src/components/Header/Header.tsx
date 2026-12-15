import { useTranslation } from "react-i18next";
import DarkModeToggle from "@/components/DarkModeToggle/DarkModeToggle";

import styles from "./Header.module.scss";

function Header() {
  const { t } = useTranslation();
  return (
    <header className={styles.header}>
      <span>{t("general.title")}</span>
      <DarkModeToggle />
    </header>
  );
}

export default Header;
