import type { Fuda } from "@/features/types";

import fudaData from "@/assets/fudaData.json";

import MonthCard from "@/components/MonthCard/MonthCard";
import ConfirmSkipModal from "@/components/ConfirmSkipModal/ConfirmSkipModal";

import styles from "./MonthSelector.module.scss";

function MonthSelector() {
  const months = [];

  for (let i = 0; i < 12; i++) {
    months[i] = fudaData.fuda.filter((fuda) => fuda.month == i) as Fuda[];
  }
  return (
    <div className={styles.monthSelector}>
      <div className={styles.monthGrid}>
        {months.map((fuda, month) => (
          <MonthCard month={month} fuda={fuda} key={month} />
        ))}
      </div>
      <ConfirmSkipModal />
    </div>
  );
}

export default MonthSelector;
