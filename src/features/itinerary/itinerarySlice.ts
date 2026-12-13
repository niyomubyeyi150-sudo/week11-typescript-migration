
import {
  createSlice,
  createSelector,
  nanoid,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { loggedOut } from "../../app/sessionActions";
import { createBooking } from "../booking/bookingSlice";

import type {
  Activity,
  ItineraryDay,
} from "../../types/domain";

// Data required when adding an activity.
interface ActivityInput {
  destinationId: string;
  name: string;
  dayId: string;
  cost: number;
}

// Direction for moving an activity within its day.
type ActivityDirection = "up" | "down";

// Complete itinerary state.
interface ItineraryState {
  activities: Activity[];
  days: ItineraryDay[];
}

// Initial itinerary state.
const initialState: ItineraryState = {
  activities: [],
  days: [
    { id: "day-1", title: "Day 1", order: 0 },
    { id: "day-2", title: "Day 2", order: 1 },
    { id: "day-3", title: "Day 3", order: 2 },
  ],
};

const itinerarySlice = createSlice({
  name: "itinerary",
  initialState,

  reducers: {
    // Add an activity to a selected day.
    activityAdded: {
      reducer(state, action: PayloadAction<Activity>) {
        const activity = action.payload;

        const dayExists = state.days.some(
          (day) => day.id === activity.dayId
        );

        if (!dayExists) return;

        const dayActivities = state.activities.filter(
          (item) => item.dayId === activity.dayId
        );

        state.activities.push({
          ...activity,
          order: dayActivities.length,
        });
      },

      prepare(activity: ActivityInput) {
        return {
          payload: {
            id: nanoid(),
            destinationId: activity.destinationId,
            name: activity.name,
            dayId: activity.dayId,
            cost: Number(activity.cost) || 0,
            notes: "",
            createdAt: new Date().toISOString(),
            order: 0,
          } satisfies Activity,
        };
      },
    },

    // Remove an activity.
    activityRemoved(
      state,
      action: PayloadAction<string>
    ) {
      const activityId = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (!activity) return;

      const dayId = activity.dayId;

      state.activities = state.activities.filter(
        (item) => item.id !== activityId
      );

      state.activities
        .filter((item) => item.dayId === dayId)
        .sort((a, b) => a.order - b.order)
        .forEach((item, index) => {
          item.order = index;
        });
    },

    // Move an activity to another day.
    activityMoved(
      state,
      action: PayloadAction<{
        activityId: string;
        targetDayId: string;
      }>
    ) {
      const { activityId, targetDayId } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      const targetDayExists = state.days.some(
        (day) => day.id === targetDayId
      );

      if (!activity || !targetDayExists) return;

      const originalDayId = activity.dayId;

      if (originalDayId === targetDayId) return;

      const targetActivities = state.activities.filter(
        (item) => item.dayId === targetDayId
      );

      activity.dayId = targetDayId;
      activity.order = targetActivities.length;

      [originalDayId, targetDayId].forEach((dayId) => {
        state.activities
          .filter((item) => item.dayId === dayId)
          .sort((a, b) => a.order - b.order)
          .forEach((item, index) => {
            item.order = index;
          });
      });
    },

    // Reorder an activity within its day.
    activityReordered(
      state,
      action: PayloadAction<{
        activityId: string;
        direction: ActivityDirection;
      }>
    ) {
      const { activityId, direction } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (!activity) return;

      const dayActivities = state.activities
        .filter((item) => item.dayId === activity.dayId)
        .sort((a, b) => a.order - b.order);

      const currentIndex = dayActivities.findIndex(
        (item) => item.id === activityId
      );

      const nextIndex =
        direction === "up"
          ? currentIndex - 1
          : currentIndex + 1;

      if (
        nextIndex < 0 ||
        nextIndex >= dayActivities.length
      ) {
        return;
      }

      const otherActivity = dayActivities[nextIndex];

      if (!otherActivity) return;

      const currentOrder = activity.order;

      activity.order = otherActivity.order;
      otherActivity.order = currentOrder;
    },

    // Update activity notes.
    activityNotesUpdated(
      state,
      action: PayloadAction<{
        activityId: string;
        notes: string;
      }>
    ) {
      const { activityId, notes } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (activity) {
        activity.notes = notes;
      }
    },

    // Add another day.
    dayAdded: {
      reducer(
        state,
        action: PayloadAction<{ id: string }>
      ) {
        const nextOrder = state.days.length;

        state.days.push({
          id: action.payload.id,
          title: `Day ${nextOrder + 1}`,
          order: nextOrder,
        });
      },

      prepare() {
        return {
          payload: {
            id: nanoid(),
          },
        };
      },
    },
  },

  // Respond to actions from other features.
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.fulfilled, () => initialState)
      .addCase(loggedOut, () => initialState);
  },
});

// Export actions.
export const {
  activityAdded,
  activityRemoved,
  activityMoved,
  activityReordered,
  activityNotesUpdated,
  dayAdded,
} = itinerarySlice.actions;

// Basic selectors.
export const selectAllActivities = (
  state: { itinerary: ItineraryState }
) => state.itinerary.activities;

export const selectAllDays = (
  state: { itinerary: ItineraryState }
) => state.itinerary.days;

// Memoized selector: activity count.
export const selectActivityCount = createSelector(
  [selectAllActivities],
  (activities) => activities.length
);

// Memoized selector: day count.
export const selectDayCount = createSelector(
  [selectAllDays],
  (days) => days.length
);

// Memoized selector: empty itinerary.
export const selectItineraryIsEmpty = createSelector(
  [selectAllActivities],
  (activities) => activities.length === 0
);

// Memoized selector: activities for a selected day.
export const selectActivitiesForDay = createSelector(
  [
    selectAllActivities,
    (_state: { itinerary: ItineraryState }, dayId: string | undefined) =>
      dayId,
  ],
  (activities, dayId) => {
    if (!dayId) return [];

    return activities
  .filter((activity) => activity.dayId === dayId)
  .slice()
  .sort((a, b) => a.order - b.order);
  }
);

export default itinerarySlice.reducer;
