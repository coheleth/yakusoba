import { store } from "@/features/store";
import * as rulesStore from "@/features/stores/Rules";
import * as matchStore from "@/features/stores/Match";
import * as playersStore from "@/features/stores/Players";
import { navigation } from "./navigation";

export function startMatch(rules: rulesStore.RulesState) {
  store.dispatch(rulesStore.setRules(rules));
  store.dispatch(playersStore.resetMatch());
  store.dispatch(matchStore.start());
  navigation.goTo("/dashboard");
}
