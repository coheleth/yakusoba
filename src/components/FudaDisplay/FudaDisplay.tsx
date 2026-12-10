import type { Fuda } from "@/features/types";

import styles from "./FudaDisplay.module.scss";

const imageModules = import.meta.glob("@/assets/fuda/*.svg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

interface FudaProps {
  fuda: Fuda;
  size?: number;
  disabled?: boolean;
  checked?: boolean;
  animated?: boolean;
}

const FudaDisplay = ({
  fuda,
  size = 64,
  disabled = false,
  checked = false,
  animated = false,
}: FudaProps) => {
  const imageSrc = Object.values(
    Object.fromEntries(
      Object.entries(imageModules).filter(
        ([key]) => key.split("/").at(-1) == `${fuda.filename}.svg`,
      ),
    ),
  )[0];

  const cssVars = {
    "--fuda-size": `${size}px`,
    "--fuda-alpha": disabled ? 0.3 : 1,
  } as React.CSSProperties;

  return (
    <div
      className={[
        styles.fudaDisplay,
        checked && styles.checked,
        animated && styles.animated,
      ].join(" ")}
      style={cssVars}
    >
      <img src={imageSrc} />
    </div>
  );
};

export default FudaDisplay;
