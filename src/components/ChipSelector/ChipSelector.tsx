import { titleCase } from "@/features/game-logic/utils";

import styles from "./ChipSelector.module.scss";

interface ChipSelectorProps {
  legend: string;
  values: string[] | number[];
  labels?: string[];
  defaultValue?: string | number;
  onChange: (value: string | number) => void;
}

function ChipSelector({
  legend,
  values,
  labels,
  defaultValue,
  onChange,
}: ChipSelectorProps) {
  return (
    <fieldset className={styles.chipSelector}>
      <legend>{legend}</legend>
      <div className={styles.chipRow}>
        {values.map((value, index) => (
          <label key={`${legend}-${value}`} className={styles.chip}>
            <input
              type="radio"
              value={value}
              name={legend}
              defaultChecked={defaultValue == value}
              onChange={() => {
                onChange(value);
              }}
            />
            {labels != undefined ? labels[index] : titleCase(value.toString())}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default ChipSelector;
