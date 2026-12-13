import type { Fuda, Yaku } from "@/features/types";
import { store } from "@/features/store";
import * as rulesStore from "@/features/stores/Rules";
import * as matchStore from "@/features/stores/Match";
import * as playersStore from "@/features/stores/Players";
import { navigation } from "@/features/game-logic/navigation";
import { getOtherPlayer } from "@/features/game-logic/utils";
import checkForYaku from "@/features/game-logic/checkForYaku";

export interface NewYakuDetail {
  yaku: Yaku[];
  player: number;
  score: number;
  sevenOrMore: boolean;
  otherPlayerKoiKoi: boolean;
}

export function startMatch(rules: rulesStore.RulesState) {
  store.dispatch(rulesStore.setRules(rules));
  store.dispatch(playersStore.resetMatch());
  store.dispatch(matchStore.start());
  navigation.goTo("/round-start");
}

export function captureFuda(fuda: Fuda[]) {
  const player = store.getState().match.playerTurn;
  store.dispatch(playersStore.captureFuda({ player, fuda }));
  proceed();
}

export function proceed() {
  const player = store.getState().match.playerTurn;
  const pileTurn = store.getState().match.pileTurn;

  if (pileTurn) {
    const { newYaku, yaku, score, sevenOrMore, otherPlayerKoiKoi } =
      checkForYaku();

    if (newYaku) {
      const event = new CustomEvent<NewYakuDetail>("app:newYaku", {
        detail: { yaku, player, score, sevenOrMore, otherPlayerKoiKoi },
      });
      document.dispatchEvent(event);

      store.dispatch(playersStore.setYaku({ player: player, yaku }));
      return;
    }

    store.dispatch(matchStore.setPlayerTurn(getOtherPlayer(player)));
  }

  store.dispatch(matchStore.setPileTurn(!pileTurn));
  navigation.goTo("/game");
}

export function callKoiKoi(player: number) {
  store.dispatch(playersStore.setKoiKoi(player));
  store.dispatch(matchStore.setPlayerTurn(getOtherPlayer(player)));
  store.dispatch(matchStore.setPileTurn(false));
  navigation.goTo("/game");
}

export function winRound(player: number) {
  store.dispatch(playersStore.commitScore(player));
  store.dispatch(playersStore.resetRound());
  store.dispatch(matchStore.setPileTurn(false));
  store.dispatch(matchStore.incrementRound());

  const round = store.getState().match.round;
  const maxRounds = store.getState().rules.rounds;

  if (round == maxRounds) {
    navigation.goTo("/game-over");
  } else {
    navigation.goTo("/round-start");
  }
}
