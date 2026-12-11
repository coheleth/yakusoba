import Button from "@/components/Button/Button";
import { startMatch } from "@/features/game-logic/mainLogic";
import { useAppSelector } from "@/features/hooks";

import styles from "./Home.module.scss";
import ChipSelector from "@/components/ChipSelector/ChipSelector";
import { useState } from "react";

function Home() {
  const rules = useAppSelector((state) => state.rules);
  const defaultRounds = rules.rounds;
  const defaultSakeYaku = rules.sakeYaku ? "true" : "false";
  const defaultSakeChaff = rules.sakeChaff ? "true" : "false";
  const defaultAltScoring = rules.altScoring ? "true" : "false";

  const [rounds, setRounds] = useState(rules.rounds);
  const [sakeYaku, setSakeYaku] = useState(rules.sakeYaku);
  const [sakeChaff, setSakeChaff] = useState(rules.sakeChaff);
  const [altScoring, setAltScoring] = useState(rules.altScoring);

  const handleStart = () => {
    startMatch({ rounds, sakeYaku, sakeChaff, altScoring });
  };

  return (
    <main className={styles.home}>
      <div className={styles.panel}>
        <div>
          <h1>YakuSoba</h1>
          <p>Simple score tracker for the Hanafuda game Koi-Koi.</p>
        </div>
        <div className={styles.ruleset}>
          <h2>Settings</h2>
          <ChipSelector
            legend="Rounds"
            values={[1, 3, 6, 12]}
            defaultValue={defaultRounds}
            onChange={(value) => {
              setRounds(value as number);
            }}
          />
          <ChipSelector
            legend="Sake Yaku"
            values={["true", "false"]}
            labels={["Enabled", "Disabled"]}
            defaultValue={defaultSakeYaku}
            onChange={(value) => {
              setSakeYaku(value == "true");
            }}
          />
          <ChipSelector
            legend="Sake counts as Chaff"
            values={["true", "false"]}
            labels={["Enabled", "Disabled"]}
            defaultValue={defaultSakeChaff}
            onChange={(value) => {
              setSakeChaff(value == "true");
            }}
          />
          <ChipSelector
            legend="Alternative Scoring"
            values={["true", "false"]}
            labels={["Enabled", "Disabled"]}
            defaultValue={defaultAltScoring}
            onChange={(value) => {
              setAltScoring(value == "true");
            }}
          />
          <ChipSelector
            legend="Language"
            values={["en", "pt"]}
            labels={["English", "Português"]}
            defaultValue={"en"}
            onChange={() => {}}
          />
        </div>
        <Button primary fillWidth onClick={handleStart}>
          Start Match
        </Button>
      </div>
    </main>
  );
}

export default Home;
