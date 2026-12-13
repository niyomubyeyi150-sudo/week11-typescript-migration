
import axios from "axios";

import api from "./axios";
import { destinationsSchema } from "../schemas/destinationSchema";

import type { Destination } from "../types/domain";

export async function fetchDestinations(): Promise<Destination[]> {
  try {
    const response = await api.get<unknown>("/data/destinations.json");

    const result = destinationsSchema.safeParse(response.data);

    if (!result.success) {
      console.error(
        "Invalid destinations API response:",
        result.error.flatten()
      );

      throw new Error(
        "The destinations data is invalid. Please try again later."
      );
    }

    return result.data;
  } catch (error: unknown) {
    console.error("Error fetching destinations:", error);

    if (error instanceof Error) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data?.message;

      if (typeof serverMessage === "string") {
        throw new Error(serverMessage, { cause: error });
      }
    }

    throw new Error(
      "Unable to load destinations. Please try again.",
      { cause: error }
    );
  }
}
