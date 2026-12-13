
import type {
  BookingRequest,
  BookingResponse,
} from "../types/domain";

// Simulate a booking API request.
export function submitBooking(
  bookingData: BookingRequest
): Promise<BookingResponse> {
  return new Promise((resolve, reject) => {
    // Simulate network delay between 500ms and 1500ms.
    const delay = Math.floor(Math.random() * 1000 + 500);

    setTimeout(() => {
      // Simulate a 20% chance of failure.
      const shouldFail = Math.random() < 0.2;

      if (shouldFail) {
        reject(
          new Error("Booking failed. Please try again.")
        );
        return;
      }

      // Generate a booking reference.
      const bookingReference = `RWA-${Date.now()
        .toString()
        .slice(-8)}`;

      const response: BookingResponse = {
        success: true,
        bookingReference,
        booking: bookingData,
        message: "Your trip has been booked successfully!",
      };

      resolve(response);
    }, delay);
  });
}
