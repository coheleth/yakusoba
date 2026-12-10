import { store } from "@/features/store";
import * as rulesStore from "@/features/stores/Rules";
import * as matchStore from "@/features/stores/Match";
import * as playersStore from "@/features/stores/Players";
import type { Fuda } from "@/features/types";
import { navigation } from "@/features/game-logic/navigation";
import { getOtherPlayer } from "@/features/game-logic/utils";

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
  const playerTurn = store.getState().match.playerTurn;
  const pileTurn = store.getState().match.pileTurn;

  if (pileTurn) {
    store.dispatch(matchStore.setPlayerTurn(getOtherPlayer(playerTurn)));
  }

  store.dispatch(matchStore.setPileTurn(!pileTurn));
  navigation.goTo("/game");
}

export function checkForYaku() {
  const player = store.getState().match.playerTurn;
  const playerFuda = store.getState().players[player].fuda;

  const brights = playerFuda.filter((fuda) =>
    fuda.type?.includes("bright"),
  ).length;
  const rainMan = playerFuda.some((fuda) => fuda.type?.includes("rain_man"));

  if (brights == 5) {
    // Five Brights
  } else if (brights == 4) {
    // Four Brights
  } else if (brights == 3) {
    if (rainMan) {
      // Rainy Brights
    } else {
      // Three Brights
    }
  }
}
