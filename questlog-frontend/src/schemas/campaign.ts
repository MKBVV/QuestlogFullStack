import { z } from "zod";

export const campaignSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional(),
  players: z.array(z.string()).optional(),
});

export type CampaignInput = z.infer<typeof campaignSchema>;
