import { z } from "zod";

export const questSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional(),
  status: z.enum(["active", "completed"]).optional(),
  campaign: z.string().optional(),
});

export type QuestInput = z.infer<typeof questSchema>;
