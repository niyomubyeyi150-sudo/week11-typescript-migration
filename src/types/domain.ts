
// A destination returned by the destinations API.
export interface Destination {
  id: string;
  name: string;
  province: string;
  region: string;
  location: string;
  type: string;
  category: string;
  description: string;
  image: string;
  estimatedCost: number;
  bestTime: string;
}

// An activity added to the user's itinerary.
export interface Activity {
  id: string;
  destinationId: string;
  name: string;
  dayId: string;
  cost: number;
  notes: string;
  createdAt: string;
  order: number;
}

// A planned day in the itinerary.
export interface ItineraryDay {
  id: string;
  title: string;
  order: number;
}

// Details of the person making the booking.
export interface Traveller {
  name: string;
  email: string;
  phone: string;
}

// Information submitted when confirming a booking.
export interface BookingRequest {
  traveller: Traveller;
  activities: Activity[];
  days: ItineraryDay[];
  totalCost: number;
  currency: "RWF";
  createdAt: string;
}

// Response returned by the simulated booking API.
export interface BookingResponse {
  success: true;
  bookingReference: string;
  booking: BookingRequest;
  message: string;
}

// Possible booking states.
export type BookingStatus =
  | "idle"
  | "submitting"
  | "succeeded"
  | "failed";
