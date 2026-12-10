import { useAppSelector } from "@/features/hooks";
import styles from "./PlayerView.module.scss";
import YakuDisplay from "../YakuDisplay/YakuDisplay";
import yaku from "@/features/game-logic/yaku";

interface PlayerViewProps {
  player: number;
}

function PlayerView({ player }: PlayerViewProps) {
  const score = useAppSelector((state) => state.players[player].score);
  const capturedFuda = useAppSelector((state) =>
    state.players.map((player) => player.fuda),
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
        <h2>Player {player + 1}</h2>
        <div>
          <span>Score:</span>
          <span>{totalScore}</span>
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
          name="Poetry Ribbons"
          points={5}
          yakuFuda={yaku.poetryRibbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        <YakuDisplay
          name="Blue Ribbons"
          points={5}
          yakuFuda={yaku.blueRibbons}
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        <YakuDisplay
          name="Ribbons"
          points={1}
          yakuFuda={yaku.ribbons}
          player={player}
          capturedFuda={capturedFuda}
          target={5}
          min={4}
        />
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
          player={player}
          capturedFuda={capturedFuda}
          target={3}
        />
        <YakuDisplay
          name="Animals"
          points={1}
          yakuFuda={yaku.animals}
          player={player}
          capturedFuda={capturedFuda}
          target={5}
          min={4}
        />
        <YakuDisplay
          name="Chaff"
          points={1}
          yakuFuda={yaku.chaff}
          player={player}
          capturedFuda={capturedFuda}
          target={10}
          min={8}
        />
      </div>
    </div>
  );
}

export default PlayerView;
