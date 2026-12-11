import { useState } from "react";
import { Link, useParams } from "react-router";
import type { Fuda } from "@/features/types";
import { useAppSelector } from "@/features/hooks";
import { captureFuda } from "@/features/game-logic/mainLogic";
import fudaData from "@/assets/fudaData.json";
import FudaDisplay from "@/components/FudaDisplay/FudaDisplay";
import Button from "@/components/Button/Button";

import styles from "./FudaSelector.module.scss";

function FudaSelector() {
  const [pickedFuda, setPickedFuda] = useState<Fuda[]>([]);

  const capturedFuda = useAppSelector((state) => state.players)
    .map((player) => player.fuda)
    .flat();

  const { month: monthParams } = useParams();

  const month = parseInt(monthParams ?? "0");
  const monthFuda = fudaData.fuda.filter(
    (fuda) => fuda.month == month,
  ) as Fuda[];

  const pickFuda = (fuda: Fuda) => {
    if (pickedFuda.includes(fuda)) {
      setPickedFuda(pickedFuda.filter((pickedFuda) => pickedFuda != fuda));
    } else if (pickedFuda.length < 2) {
      setPickedFuda([...pickedFuda, fuda]);
    }
  };

  const confirmPickedFuda = () => {
    captureFuda(pickedFuda);
  };

  return (
    <div className={styles.fudaSelector}>
      <Link to="/game">&larr; Back to Month Selection</Link>
      <div className={styles.fudaGrid}>
        {monthFuda.map((fuda) => (
          <Button
            borderLess
            onClick={() => pickFuda(fuda)}
            className={styles.fudaButton}
            key={fuda.filename}
          >
            <FudaDisplay
              fuda={fuda}
              animated
              size={96}
              disabled={capturedFuda.includes(fuda)}
              checked={pickedFuda.includes(fuda)}
            />
          </Button>
        ))}
      </div>
      <Button
        primary
        onClick={confirmPickedFuda}
        disabled={pickedFuda.length < 2}
        className={styles.confirmButton}
      >
        Confirm
      </Button>
    </div>
  );
}

export default FudaSelector;
