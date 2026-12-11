import { Link } from "react-router";
import type { Fuda } from "@/features/types";
import { useAppSelector } from "@/features/hooks";
import FudaDisplay from "../FudaDisplay/FudaDisplay";

import styles from "./MonthCard.module.scss";

interface MonthCardProps {
  month: number;
  fuda: Fuda[];
}

function MonthCard({ month, fuda }: MonthCardProps) {
  const capturedFuda = useAppSelector((state) => state.players)
    .map((player) => player.fuda)
    .flat();

  return (
    <Link className={styles.monthCard} to={`/game/${month}`}>
      {fuda.map((fuda) => (
        <FudaDisplay
          fuda={fuda}
          size={40}
          disabled={capturedFuda.includes(fuda)}
          animated
          key={fuda.filename}
        />
      ))}
    </Link>
  );
}

export default MonthCard;
