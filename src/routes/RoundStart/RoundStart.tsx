import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";

import Button from "@/components/Button/Button";

import styles from "./RoundStart.module.scss";

function GameStart() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const round = useAppSelector((state) => state.match.round) + 1;
  const maxRounds = useAppSelector((state) => state.rules.rounds);
  const player = useAppSelector((state) => state.match.playerTurn) + 1;

  const handleStart = () => {
    navigate("/game");
  };

  return (
    <div className={styles.roundStart}>
      <h1>
        {t("round_start.heading", { round, maxRounds })}
        {/* Round {round + 1}&nbsp;of&nbsp;{maxRounds} */}
      </h1>
      <span>{t("round_start.player", { player })}</span>
      <Button primary onClick={handleStart}>
        {t("round_start.button_start")}
      </Button>
    </div>
  );
}
export default GameStart;
