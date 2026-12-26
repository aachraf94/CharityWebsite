import { z } from "zod";

/** Limits for what visitors write in their own account, at sign-up and in later updates. */
export const profileSchema = z
  .object({
    name: z.string().trim().min(2, "Nom requis").max(100),
    email: z.string().max(255),
    phone: z.string().max(20).nullable(),
    motivation: z.string().max(500).nullable(),
    image: z.string().max(500).nullable(),
  })
  .partial();
