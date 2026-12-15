import { useState } from "react";
import { useTranslation } from "react-i18next";

import { startMatch } from "@/features/game-logic/mainLogic";
import { useAppSelector } from "@/features/hooks";

import Button from "@/components/Button/Button";
import ChipSelector from "@/components/ChipSelector/ChipSelector";

import styles from "./Home.module.scss";

function Home() {
  const { t } = useTranslation();

  const rules = useAppSelector((state) => state.rules);
  const defaultRounds = rules.rounds;
  const defaultSakeYaku = rules.sakeYaku ? "true" : "false";
  const defaultSakeChaff = rules.sakeChaff ? "true" : "false";
  const defaultAltScoring = rules.altScoring ? "true" : "false";
  const defaultShowAllYaku = rules.showAllYaku ? "true" : "false";

  const [rounds, setRounds] = useState(rules.rounds);
  const [sakeYaku, setSakeYaku] = useState(rules.sakeYaku);
  const [sakeChaff, setSakeChaff] = useState(rules.sakeChaff);
  const [altScoring, setAltScoring] = useState(rules.altScoring);
  const [showAllYaku, setShowAllYaku] = useState(rules.showAllYaku);

  const handleStart = () => {
    startMatch({ rounds, sakeYaku, sakeChaff, altScoring, showAllYaku });
  };

  const labelOnOff = [t("home.option_enabled"), t("home.option_disabled")];

  return (
    <main className={styles.home}>
      <div className={styles.panel}>
        <div>
          <h1>{t("general.title")}</h1>
          <p>{t("general.description")}</p>
        </div>
        <div className={styles.ruleset}>
          <h2>{t("home.heading_settings")}</h2>
          <ChipSelector
            legend={t("home.label_rounds")}
            values={[1, 3, 6, 12]}
            defaultValue={defaultRounds}
            onChange={(value) => {
              setRounds(value as number);
            }}
          />
          <ChipSelector
            legend={t("home.label_sake_yaku")}
            values={["true", "false"]}
            labels={labelOnOff}
            defaultValue={defaultSakeYaku}
            onChange={(value) => {
              setSakeYaku(value == "true");
            }}
          />
          <ChipSelector
            legend={t("home.label_sake_chaff")}
            values={["true", "false"]}
            labels={labelOnOff}
            defaultValue={defaultSakeChaff}
            onChange={(value) => {
              setSakeChaff(value == "true");
            }}
          />
          <ChipSelector
            legend={t("home.label_alt_scoring")}
            values={["true", "false"]}
            labels={labelOnOff}
            defaultValue={defaultAltScoring}
            onChange={(value) => {
              setAltScoring(value == "true");
            }}
          />
          <ChipSelector
            legend={t("home.label_show_all_yaku")}
            values={["true", "false"]}
            labels={labelOnOff}
            defaultValue={defaultShowAllYaku}
            onChange={(value) => {
              setShowAllYaku(value == "true");
            }}
          />
        </div>
        <Button primary fillWidth onClick={handleStart}>
          {t("home.button_start_match")}
        </Button>
      </div>
    </main>
  );
}

export default Home;
