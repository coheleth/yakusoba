import { MdCheck } from "react-icons/md";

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
            <span className={styles.checkMark}>
              <MdCheck size={16} />
            </span>
            <span>
              {labels != undefined ? labels[index] : value.toString()}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default ChipSelector;
