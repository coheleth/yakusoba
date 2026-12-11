import { useAppSelector } from "@/features/hooks";
import styles from "./PlayerView.module.scss";
import YakuDisplay from "../YakuDisplay/YakuDisplay";
import yaku from "@/features/game-logic/yaku";

interface PlayerViewProps {
  player: number;
}

function PlayerView({ player }: PlayerViewProps) {
  const score = useAppSelector((state) => state.players[player].score);
  const koiKoi = useAppSelector((state) => state.players[player].koiKoi);
  const playerFuda = useAppSelector((state) => state.players[player].fuda);
  const sakeChaff = useAppSelector((state) => state.rules.sakeChaff);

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
          <h2>Player {player + 1}</h2>
        </div>
        <div className={styles.playerCardBody}>
          <div className={styles.inline}>
            <span>Score:</span>
            <span className={styles.score}>{totalScore}</span>
          </div>

          <div className={styles.inline}>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>Ribbons</span>
              <span>{ribbonCount}/5</span>
            </div>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>Animals</span>
              <span>{animalCount}/5</span>
            </div>
            <div className={styles.bigAngryNumberWrapper}>
              <span className={styles.bigAngryNumberLabel}>Chaff</span>
              <span>{chaffCount}/10</span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.yakuList}>
        {capturedBrights == 4 && (
          <YakuDisplay
            name="Five Brights"
            points={15}
            yakuFuda={yaku.rainyBrights}
            player={player}
            capturedFuda={capturedFuda}
            target={5}
            exact
          />
        )}
        {capturedBrights == 3 && (
          <YakuDisplay
            name="Four Brights"
            points={8}
            yakuFuda={yaku.brights}
            player={player}
            capturedFuda={capturedFuda}
            target={4}
          />
        )}
        {capturedFuda[player].includes(yaku.rainMan) && (
          <YakuDisplay
            name="Four Rainy Brights"
            points={7}
            yakuFuda={yaku.rainyBrights}
            player={player}
            capturedFuda={capturedFuda}
            target={4}
          />
        )}
        {capturedBrights < 3 && (
          <YakuDisplay
            name="Three Brights"
            points={6}
            yakuFuda={yaku.brights}
            player={player}
            capturedFuda={capturedFuda}
            target={3}
          />
        )}

        <YakuDisplay
          name="Poetry + Blue Ribbons"
          points={10}
          yakuFuda={[...yaku.poetryRibbons, ...yaku.blueRibbons]}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={6}
          exact
        />
        <YakuDisplay
          name="Poetry Ribbons"
          points={5}
          yakuFuda={yaku.poetryRibbons}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        <YakuDisplay
          name="Blue Ribbons"
          points={5}
          yakuFuda={yaku.blueRibbons}
          bonusFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        {/* <YakuDisplay
          name="Ribbons"
          points={1}
          yakuFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={5}
          min={4}
        /> */}
        {capturedFuda[player].includes(yaku.sake) && (
          <>
            <YakuDisplay
              name="Sake + Sakura"
              points={5}
              yakuFuda={yaku.sakeSakura}
              player={player}
              capturedFuda={capturedFuda}
              target={2}
            />
            <YakuDisplay
              name="Sake + Moon"
              points={5}
              yakuFuda={yaku.sakeMoon}
              player={player}
              capturedFuda={capturedFuda}
              target={2}
            />
          </>
        )}
        <YakuDisplay
          name="Inu/Shika/Chou"
          points={5}
          yakuFuda={yaku.inuShikaChou}
          bonusFuda={yaku.animals}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        {/* <YakuDisplay
          name="Animals"
          points={1}
          yakuFuda={yaku.animals}
          player={player}
          capturedFuda={capturedFuda}
          target={5}
          min={4}
        /> */}
        {/* <YakuDisplay
          name="Chaff"
          points={1}
          yakuFuda={yaku.chaff}
          player={player}
          capturedFuda={capturedFuda}
          target={10}
          min={8}
        /> */}
      </div>
    </div>
  );
}

export default PlayerView;
