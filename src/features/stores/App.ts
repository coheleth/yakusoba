import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/features/store";

type Language = "en" | "pt";

export interface AppState {
  language: Language;
  darkMode: boolean;
}

const initialState: AppState = {
  language: "en",
  darkMode: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload;
    },
  },
});

export const selectApp = (state: RootState) => state.app;
export default appSlice.reducer;
