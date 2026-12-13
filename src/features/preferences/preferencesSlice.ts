
import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Allowed theme values.
export type Theme = "light" | "dark";

// Allowed currency values.
export type Currency = "RWF" | "USD";

// Describes the preferences state.
interface PreferencesState {
  theme: Theme;
  currency: Currency;
}

// Initial preferences.
const initialState: PreferencesState = {
  theme: "light",
  currency: "RWF",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,

  
  reducers: {
    themeChanged: (
      state,
      action: PayloadAction<Theme>
    ) => {
      if (
        action.payload === "light" ||
        action.payload === "dark"
      ) {
        state.theme = action.payload;
      }
    },

    currencyChanged: (
      state,
      action: PayloadAction<Currency>
    ) => {
      if (
        action.payload === "RWF" ||
        action.payload === "USD"
      ) {
        state.currency = action.payload;
      }
    },
  },

});

// Export actions.
export const {
  themeChanged,
  currencyChanged,
} = preferencesSlice.actions;

// Selectors.
export const selectTheme = (
  state: { preferences: PreferencesState }
): Theme => state.preferences.theme;

export const selectCurrency = (
  state: { preferences: PreferencesState }
): Currency => state.preferences.currency;

export default preferencesSlice.reducer;
