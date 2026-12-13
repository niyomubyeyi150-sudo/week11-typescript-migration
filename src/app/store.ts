
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { z } from "zod";

import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

const STORAGE_KEY = "rwanda-explorer-state";

// Validate saved activities.
const activitySchema = z.object({
  id: z.string(),
  destinationId: z.string(),
  name: z.string(),
  dayId: z.string(),
  cost: z.number(),
  notes: z.string(),
  createdAt: z.string(),
  order: z.number(),
});

// Validate saved itinerary days.
const itineraryDaySchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number(),
});

// Validate each persisted state section.
const itinerarySchema = z.object({
  activities: z.array(activitySchema),
  days: z.array(itineraryDaySchema),
});

const budgetSchema = z.object({
  totalBudget: z.number().finite(),
});

const preferencesSchema = z.object({
  theme: z.enum(["light", "dark"]),
  currency: z.enum(["RWF", "USD"]),
});

// Combine all application reducers.
const rootReducer = combineReducers({
  itinerary: itineraryReducer,
  budget: budgetReducer,
  booking: bookingReducer,
  preferences: preferencesReducer,
});

// Derive the complete Redux state type.
export type RootState = ReturnType<typeof rootReducer>;

// Load saved state and validate it before using it.
function loadPersistedState(): RootState | undefined {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) {
      return undefined;
    }

    const parsedState: unknown = JSON.parse(savedState);

    const result = z.object({
      itinerary: itinerarySchema.optional(),
      budget: budgetSchema.optional(),
      preferences: preferencesSchema.optional(),
    }).safeParse(parsedState);

    if (!result.success) {
      console.error(
        "Invalid saved application state:",
        result.error.flatten()
      );

      return undefined;
    }

    // Get the reducers' default initial state.
    const initialState = rootReducer(undefined, {
      type: "@@INIT",
    });

    // Restore valid saved sections while keeping defaults
    // for sections that were not saved.
    return {
      ...initialState,
      ...result.data,
    };
  } catch (error: unknown) {
    console.error("Could not load saved application state:", error);

    return undefined;
  }
}

// Create the Redux store.
export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadPersistedState(),
});

// Derive the dispatch type.
export type AppDispatch = typeof store.dispatch;

// Persist only itinerary, budget, and preferences.
let persistTimer: ReturnType<typeof setTimeout> | undefined;

store.subscribe(() => {
  if (persistTimer !== undefined) {
    clearTimeout(persistTimer);
  }

  persistTimer = setTimeout(() => {
    try {
      const { itinerary, budget, preferences } = store.getState();

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          itinerary,
          budget,
          preferences,
        })
      );
    } catch (error: unknown) {
      console.error("Could not save application state:", error);
    }
  }, 300);
});
