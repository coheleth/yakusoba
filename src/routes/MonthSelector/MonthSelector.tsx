import type { Fuda } from "@/features/types";
import { proceed } from "@/features/game-logic/mainLogic";
import fudaData from "@/assets/fudaData.json";
import MonthCard from "@/components/MonthCard/MonthCard";
import Button from "@/components/Button/Button";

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
      <Button onClick={proceed}>Skip</Button>
    </div>
  );
}

export default MonthSelector;
