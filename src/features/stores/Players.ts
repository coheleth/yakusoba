import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/features/store";
import type { Fuda, Yaku } from "@/features/types";
import { getOtherPlayer } from "@/features/game-logic/utils";

export interface PlayerState {
  fuda: Fuda[];
  koiKoi: boolean;
  score: number[];
  potentialScore: number;
  yaku: Yaku[];
}

interface CaptureFudaProps {
  player: number;
  fuda: Fuda[];
}

interface ScoreProps {
  player: number;
  score: number;
}

interface YakuProps {
  player: number;
  yaku: Yaku[];
}

const initialState: PlayerState[] = Array<PlayerState>(2).fill({
  fuda: [],
  koiKoi: false,
  score: [],
  potentialScore: 0,
  yaku: [],
});

export const playersSlice = createSlice({
  name: "players",
  initialState,
  reducers: {
    setKoiKoi: (state, action: PayloadAction<number>) => {
      state[action.payload].koiKoi = true;
    },
    resetRound: (state) => {
      state.forEach((player) => {
        player.koiKoi = false;
        player.yaku = [];
        player.fuda = [];
        player.potentialScore = 0;
      });
    },
    resetMatch: () => initialState,
    captureFuda: (state, action: PayloadAction<CaptureFudaProps>) => {
      state[action.payload.player].fuda.push(...action.payload.fuda);
    },
    setPotentialScore: (state, action: PayloadAction<ScoreProps>) => {
      state[action.payload.player].potentialScore = action.payload.score;
    },
    commitScore: (state, action: PayloadAction<number>) => {
      state[action.payload].score.push(state[action.payload].potentialScore);
      state[getOtherPlayer(action.payload)].score.push(0);
    },
    setYaku: (state, action: PayloadAction<YakuProps>) => {
      state[action.payload.player].yaku = action.payload.yaku;
    },
  },
});

export const {
  setKoiKoi,
  resetRound,
  resetMatch,
  captureFuda,
  setPotentialScore,
  commitScore,
  setYaku,
} = playersSlice.actions;
export const selectPlayers = (state: RootState) => state.players;
export default playersSlice.reducer;
