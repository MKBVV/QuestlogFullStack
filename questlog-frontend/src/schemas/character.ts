import { z } from "zod";
import { RACES, CLASSES, GENDERS } from "@/utils/constants";

export const characterSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  class: z.enum(CLASSES),
  race: z.enum(RACES),
  gender: z.enum(GENDERS),
  level: z.coerce
    .number()
    .int()
    .min(1, "Level must be at least 1")
    .max(20, "Level cannot exceed 20"),
  campaign: z.string().min(1, "Campaign is required"),
});

export type CharacterInput = z.infer<typeof characterSchema>;
