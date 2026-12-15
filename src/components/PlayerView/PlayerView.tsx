import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/features/hooks";
import { getYakuScore, yaku } from "@/features/game-logic/yaku";
import { getOtherPlayer } from "@/features/game-logic/utils";

import YakuDisplay from "@/components/YakuDisplay/YakuDisplay";

import styles from "./PlayerView.module.scss";

interface PlayerViewProps {
  player: number;
}

function PlayerView({ player }: PlayerViewProps) {
  const { t } = useTranslation();

  const score = useAppSelector((state) => state.players[player].score);
  const koiKoi = useAppSelector((state) => state.players[player].koiKoi);
  const playerFuda = useAppSelector((state) => state.players[player].fuda);
  const sakeYaku = useAppSelector((state) => state.rules.sakeYaku);
  const sakeChaff = useAppSelector((state) => state.rules.sakeChaff);
  const showAllYaku = useAppSelector((state) => state.rules.showAllYaku);

  const hasSake =
    playerFuda.some((fuda) => fuda.type?.includes("sake")) && sakeChaff;
  const ribbonCount = playerFuda.filter((fuda) =>
    fuda.type?.includes("ribbon"),
  ).length;
  const animalCount = playerFuda.filter((fuda) =>
    fuda.type?.includes("animal"),
  ).length;
  const chaffCount =
    playerFuda.filter((fuda) => fuda.type === undefined).length +
    (hasSake ? 1 : 0);

  const capturedFuda = useAppSelector((state) => state.players).map(
    (player) => player.fuda,
  );

  const capturedBrights = capturedFuda[player].filter((fuda) =>
    fuda.type?.includes("bright"),
  ).length;

  let totalScore = 0;
  if (score.length > 0) {
    totalScore = score.reduce((a, b) => a + b);
  }

  return (
    <div className={styles.playerView}>
      <div className={styles.playerCard}>
        <div className={styles.playerCardHead}>
          {koiKoi && <span className={styles.koiKoiIndicator}>KoiKoi</span>}
          <h2>{t("player_view.player", { player: player + 1 })}</h2>
        </div>
        <div className={styles.playerCardBody}>
          <div className={styles.inline}>
            <span>{t("player_view.score")}</span>
            <span className={styles.score}>{totalScore}</span>
          </div>

          <div className={styles.inline}>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>
                {t("yaku.ribbons")}
              </span>
              <span>{ribbonCount}/5</span>
            </div>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>
                {t("yaku.animals")}
              </span>
              <span>{animalCount}/5</span>
            </div>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>
                {t("yaku.chaff")}
              </span>
              <span>{chaffCount}/10</span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.yakuList}>
        {(capturedBrights == 4 || showAllYaku) && (
          <YakuDisplay
            name={t("yaku.five_brights")}
            points={getYakuScore().fiveBrights}
            yakuFuda={yaku.rainyBrights}
            player={player}
            capturedFuda={capturedFuda}
            target={5}
            exact
          />
        )}
        {(capturedBrights == 3 || showAllYaku) && (
          <YakuDisplay
            name={t("yaku.four_brights")}
            points={getYakuScore().fourBrights}
            yakuFuda={yaku.brights}
            player={player}
            capturedFuda={capturedFuda}
            target={4}
          />
        )}
        {(capturedFuda[player].includes(yaku.rainMan) || showAllYaku) && (
          <YakuDisplay
            name={t("yaku.rainy_brights")}
            points={getYakuScore().rainyBrights}
            yakuFuda={yaku.rainyBrights}
            player={player}
            capturedFuda={capturedFuda}
            target={4}
            disabled={capturedFuda[getOtherPlayer(player)].includes(
              yaku.rainMan,
            )}
          />
        )}
        {(capturedBrights < 3 || showAllYaku) && (
          <YakuDisplay
            name={t("yaku.three_brights")}
            points={getYakuScore().threeBrights}
            yakuFuda={yaku.brights}
            player={player}
            capturedFuda={capturedFuda}
            target={3}
          />
        )}

        <YakuDisplay
          name={t("yaku.poetry_blue_ribbons")}
          points={getYakuScore().poetryBlueRibbons}
          yakuFuda={[...yaku.poetryRibbons, ...yaku.blueRibbons]}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={6}
          exact
        />
        <YakuDisplay
          name={t("yaku.poetry_ribbons")}
          points={getYakuScore().poetryRibbons}
          yakuFuda={yaku.poetryRibbons}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
          exact
        />
        <YakuDisplay
          name={t("yaku.blue_ribbons")}
          points={getYakuScore().blueRibbons}
          yakuFuda={yaku.blueRibbons}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
          exact
        />
        <YakuDisplay
          name={t("yaku.inu_shika_chou")}
          points={getYakuScore().inuShikaChou}
          yakuFuda={yaku.inuShikaChou}
          bonusFuda={yaku.animals}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
          exact
        />
        {sakeYaku &&
          (capturedFuda[player].includes(yaku.sake) || showAllYaku) && (
            <>
              <YakuDisplay
                name={t("yaku.sake_sakura")}
                points={getYakuScore().sakeSakura}
                yakuFuda={yaku.sakeSakura}
                player={player}
                capturedFuda={capturedFuda}
                target={2}
                exact
              />
              <YakuDisplay
                name={t("yaku.sake_moon")}
                points={getYakuScore().sakeMoon}
                yakuFuda={yaku.sakeMoon}
                player={player}
                capturedFuda={capturedFuda}
                target={2}
                exact
              />
            </>
          )}
      </div>
    </div>
  );
}

export default PlayerView;
