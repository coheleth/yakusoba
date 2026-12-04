import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./stores/App";
import rulesReducer from "./stores/Rules";
import matchReducer from "./stores/Match";
import playersReducer from "./stores/Players";

export const store = configureStore({
  reducer: {
    app: appReducer,
    rules: rulesReducer,
    match: matchReducer,
    players: playersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
