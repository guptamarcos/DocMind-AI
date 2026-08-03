import { z } from "zod";

export const createPdfSchema = z.object({
  url: z.string().trim().min(1, "URL is required"),

  storedName: z.string().trim().min(1, "Stored name is required"),

  originalName: z.string().trim().min(1, "Original name is required"),

  size: z.object({
    bytes: z.number().int().nonnegative("Size must be a positive number"),

    formatted: z.string().trim().min(1, "Formatted size is required"),
  }),

  mimeType: z.string().trim().min(1, "MIME type is required"),
});
