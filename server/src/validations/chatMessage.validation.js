import { z } from "zod";

export const chatMessageSchema = z.object({
  query: z
    .string()
    .trim()
    .min(5, "Query must be at least 5 characters")
    .max(500, "Query cannot exceed 500 characters"),
});
