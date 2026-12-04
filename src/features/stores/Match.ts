import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/features/store";

export interface MatchState {
  started: boolean;
  playerTurn: number;
  pileTurn: boolean;
  round: number;
}

const initialState: MatchState = {
  started: false,
  playerTurn: 0,
  pileTurn: false,
  round: 0,
};

export const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    start: (state) => {
      state.started = true;
      state.round = 0;
      state.pileTurn = false;
    },
    incrementRound: (state) => {
      state.round++;
    },
    settPlayerTurn: (state, action: PayloadAction<number>) => {
      state.playerTurn = action.payload;
    },
    setPileTurn: (state, action: PayloadAction<boolean>) => {
      state.pileTurn = action.payload;
    },
  },
});

export const { start, incrementRound, settPlayerTurn, setPileTurn } =
  matchSlice.actions;
export const selectMatch = (state: RootState) => state.match;
export default matchSlice.reducer;
