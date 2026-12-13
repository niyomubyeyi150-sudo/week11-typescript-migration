
import { z } from "zod";

// Validate one destination.
export const destinationSchema = z.object({
  id: z.string(),
  name: z.string(),
  province: z.string(),
  region: z.string(),
  location: z.string(),
  type: z.string(),
  category: z.string(),
  description: z.string(),
  image: z.string().url(),
  estimatedCost: z.number(),
  bestTime: z.string(),
});

// Validate the complete destinations API response.
export const destinationsSchema = z.array(destinationSchema);

// Generate the TypeScript type from the Zod schema.
export type Destination = z.infer<typeof destinationSchema>;
