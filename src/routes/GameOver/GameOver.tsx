import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";

import styles from "./GameOver.module.scss";
import Button from "@/components/Button/Button";

function GameOver() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const rounds = useAppSelector((state) => state.rules.rounds);
  const score = useAppSelector((state) => state.players).map(
    (player) => player.score,
  );
  const totalScore = score.map((score) =>
    score.reduce((sum, score) => sum + score, 0),
  );
  const winner = score[0] > score[1] ? 0 : 1;

  const handleRestart = () => {
    navigate("/");
  };

  return (
    <main className={styles.gameOver}>
      <div className={styles.panel}>
        <h1>{t("game_over.title")}</h1>
        <h2>{t("game_over.winner", { winner: winner + 1 })}</h2>
        <h2>{t("game_over.heading_score")}</h2>
        <table>
          <thead>
            <tr>
              <th className={styles.rowHead}>{t("game_over.label_round")}</th>
              <th>{t("game_over.label_player", { player: 1 })}</th>
              <th>{t("game_over.label_player", { player: 2 })}</th>
            </tr>
          </thead>
          <tbody>
            {Array(rounds)
              .fill(0)
              .map((_, round) => (
                <tr key={round}>
                  <td className={styles.rowHead}>{round + 1}</td>
                  <td>{score[0][round]}</td>
                  <td>{score[1][round] ?? 0}</td>
                </tr>
              ))}
            <tr className={styles.totalRow}>
              <td className={styles.rowHead}>{t("game_over.label_total")}</td>
              <td>{totalScore[0]}</td>
              <td>{totalScore[1]}</td>
            </tr>
          </tbody>
        </table>
        <Button primary onClick={handleRestart}>
          {t("game_over.button_restart")}
        </Button>
      </div>
    </main>
  );
}

export default GameOver;
