import type { Yaku } from "@/features/types";
import { store } from "@/features/store";
import { setPotentialScore } from "../stores/Players";
import { getOtherPlayer } from "./utils";

function checkForYaku() {
  const player = store.getState().match.playerTurn;
  const playerFuda = store.getState().players[player].fuda;
  const previousScore = store.getState().players[player].potentialScore;
  const altScoring = store.getState().rules.altScoring;
  const sakeYaku = store.getState().rules.sakeYaku;
  const sakeChaff = store.getState().rules.sakeChaff;
  const otherPlayerKoiKoi =
    store.getState().players[getOtherPlayer(player)].koiKoi;

  const brights = playerFuda.filter((fuda) =>
    fuda.type?.includes("bright"),
  ).length;
  const rainMan = playerFuda.some((fuda) => fuda.type?.includes("rain_man"));

  const sake = playerFuda.some((fuda) => fuda.type?.includes("sake"));
  const sakura = playerFuda.some((fuda) => fuda.type?.includes("sakura"));
  const moon = playerFuda.some((fuda) => fuda.type?.includes("moon"));

  const poetryRibbons = playerFuda.filter((fuda) =>
    fuda.type?.includes("poetry_ribbon"),
  ).length;
  const blueRibbons = playerFuda.filter((fuda) =>
    fuda.type?.includes("blue_ribbon"),
  ).length;
  const ribbons = playerFuda.filter((fuda) =>
    fuda.type?.includes("ribbon"),
  ).length;

  const inuShikaChou = playerFuda.filter((fuda) =>
    fuda.type?.includes("inu_shika_chou"),
  ).length;
  const animals = playerFuda.filter((fuda) =>
    fuda.type?.includes("animal"),
  ).length;

  const chaff =
    playerFuda.filter((fuda) => fuda.type === undefined).length +
    (sake && sakeChaff ? 1 : 0);

  const yaku: Yaku[] = [];

  if (brights == 5) {
    // Five Brights
    yaku.push({ name: "five_brights", score: altScoring ? 10 : 15 });
  } else if (brights == 4) {
    // Four Brights
    yaku.push({ name: "four_brights", score: 8 });
  } else if (brights == 3) {
    if (rainMan) {
      // Rainy Brights
      yaku.push({ name: "rainy_brights", score: 7 });
    } else {
      // Three Brights
      yaku.push({ name: "three_brights", score: altScoring ? 5 : 6 });
    }
  }

  if (sake && sakeYaku) {
    if (sakura) {
      // Hanamizake
      yaku.push({ name: "hanamizake", score: 5 });
    }
    if (moon) {
      // Tsukimizake
      yaku.push({ name: "tsukimizake", score: 5 });
    }
  }

  if (poetryRibbons == 3 && blueRibbons == 3) {
    // Poetry + Blue Ribbons
    const extraRibbons = Math.max(ribbons - 6, 0);
    yaku.push({ name: "poetry_blue_ribbons", score: 10, bonus: extraRibbons });
  } else if (poetryRibbons == 3) {
    // Poetry Ribbons
    const extraRibbons = Math.max(ribbons - 3, 0);
    yaku.push({ name: "poetry_ribbons", score: 5, bonus: extraRibbons });
  } else if (blueRibbons == 3) {
    // Blue Ribbons
    const extraRibbons = Math.max(ribbons - 3, 0);
    yaku.push({ name: "blue_ribbons", score: 5, bonus: extraRibbons });
  } else if (ribbons >= 5) {
    // Ribbons
    const extraRibbons = Math.max(ribbons - 5, 0);
    yaku.push({ name: "ribbons", score: 1, bonus: extraRibbons });
  }

  if (inuShikaChou == 3) {
    // Inu Shika Chou
    const extraAnimals = Math.max(animals - 3, 0);
    yaku.push({ name: "inu_shika_chou", score: 5, bonus: extraAnimals });
  } else if (animals >= 5) {
    const extraAnimals = Math.max(animals - 5, 0);
    yaku.push({ name: "animals", score: 1, bonus: extraAnimals });
  }

  if (chaff >= 10) {
    // Chaff
    const extraChaff = Math.max(chaff - 10, 0);
    yaku.push({ name: "chaff", score: 1, bonus: extraChaff });
  }

  let score = yaku.reduce(
    (sum, yaku) => sum + yaku.score + (yaku.bonus ?? 0),
    0,
  );

  const newYaku = score > previousScore;

  if (newYaku) {
    store.dispatch(setPotentialScore({ player, score }));
  }

  let sevenOrMore = false;
  if (score >= 7) {
    score *= 2;
    sevenOrMore = true;
  }

  if (otherPlayerKoiKoi) {
    score *= 2;
  }

  return { newYaku, yaku, score, sevenOrMore, otherPlayerKoiKoi };
}

export default checkForYaku;
