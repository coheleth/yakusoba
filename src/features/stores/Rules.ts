import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/features/store";

export interface RulesState {
  rounds: number;
  altScoring: boolean;
  sakeYaku: boolean;
  sakeChaff: boolean;
  showAllYaku: boolean;
}

const initialState: RulesState = {
  rounds: 6,
  altScoring: false,
  sakeYaku: true,
  sakeChaff: true,
  showAllYaku: false,
};

export const rulesSlice = createSlice({
  name: "rules",
  initialState,
  reducers: {
    setRules: (_state, action: PayloadAction<RulesState>) => action.payload,
    resetRules: () => initialState,
  },
});

export const { setRules, resetRules } = rulesSlice.actions;

export const selectRules = (state: RootState) => state.rules;
export default rulesSlice.reducer;
