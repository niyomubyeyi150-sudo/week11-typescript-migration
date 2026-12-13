
import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import { submitBooking as sendBooking } from "../../api/bookingApi";
import { loggedOut } from "../../app/sessionActions";

import type {
  BookingRequest,
  BookingResponse,
  BookingStatus,
} from "../../types/domain";

// Describes the booking Redux state.
interface BookingState {
  status: BookingStatus;
  booking: BookingResponse | null;
  error: string | null;
}

// Send booking details to the simulated API.
export const createBooking = createAsyncThunk<
  BookingResponse,
  BookingRequest,
  { rejectValue: string }
>(
  "booking/createBooking",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await sendBooking(bookingData);
      return response;
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      return rejectWithValue(message);
    }
  }
);

// Initial booking state.
const initialState: BookingState = {
  status: "idle",
  booking: null,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    bookingReset: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      // Booking request started.
      .addCase(createBooking.pending, (state) => {
        state.status = "submitting";
        state.error = null;
        state.booking = null;
      })

      // Booking completed successfully.
      .addCase(createBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.booking = action.payload;
        state.error = null;
      })

      // Booking request failed.
      .addCase(createBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ||
          "Booking failed. Please try again.";
      })

      // Reset booking information when the user logs out.
      .addCase(loggedOut, () => initialState);
  },
});

// Export actions.
export const { bookingReset } = bookingSlice.actions;

// Selectors.
export const selectBookingStatus = (
  state: { booking: BookingState }
): BookingStatus => state.booking.status;

export const selectBooking = (
  state: { booking: BookingState }
): BookingResponse | null => state.booking.booking;

export const selectBookingError = (
  state: { booking: BookingState }
): string | null => state.booking.error;

export default bookingSlice.reducer;
