
import {
  createSlice,
  createSelector,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { selectAllActivities } from "../itinerary/itinerarySlice";

import type { Activity } from "../../types/domain";

// Describes the budget state.
interface BudgetState {
  totalBudget: number;
}

// Describes the information returned for each activity cost.
interface ActivityCost {
  id: string;
  name: string;
  cost: number;
}

// Initial budget state.
const initialState: BudgetState = {
  totalBudget: 500000,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,

  reducers: {
    budgetLimitUpdated: (
      state,
      action: PayloadAction<number>
    ) => {
      const newBudget = Number(action.payload);

      if (Number.isFinite(newBudget) && newBudget >= 0) {
        state.totalBudget = newBudget;
      }
    },
  },
});

export const { budgetLimitUpdated } = budgetSlice.actions;

// Read the total budget.
export const selectTotalBudget = (
  state: { budget: BudgetState }
): number => state.budget.totalBudget;

// Calculate total activity spending.
export const selectTotalSpent = createSelector(
  [selectAllActivities],
  (activities: Activity[]): number =>
    activities.reduce(
      (total, activity) => total + (Number(activity.cost) || 0),
      0
    )
);

// Calculate remaining budget.
export const selectRemainingBudget = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent): number => budget - spent
);

// Calculate budget progress.
export const selectBudgetProgress = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent): number => {
    if (budget <= 0) {
      return spent > 0 ? 100 : 0;
    }

    return Math.min((spent / budget) * 100, 100);
  }
);

// Check whether spending exceeds the budget.
export const selectIsOverBudget = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent): boolean => spent > budget
);

// Get individual activity costs.
export const selectActivityCosts = createSelector(
  [selectAllActivities],
  (activities: Activity[]): ActivityCost[] =>
    activities.map((activity) => ({
      id: activity.id,
      name: activity.name,
      cost: Number(activity.cost) || 0,
    }))
);

export default budgetSlice.reducer;
