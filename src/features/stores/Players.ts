import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/features/store";
import type { Fuda, Yaku } from "../types";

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
        player.potentialScore = 0;
      });
    },
    resetMatch: () => initialState,
    captureFuda: (state, action: PayloadAction<CaptureFudaProps>) => {
      state[action.payload.player].fuda.push(...action.payload.fuda);
    },
  },
});

export const { setKoiKoi, resetRound, resetMatch, captureFuda } =
  playersSlice.actions;
export const selectPlayers = (state: RootState) => state.players;
export default playersSlice.reducer;
