import { z } from "zod";
import { photoKeys } from "@/lib/images";

export const needSchema = z.object({
  title: z.string().trim().min(3, "Titre trop court").max(120),
  description: z.string().trim().min(10, "Description trop courte").max(2000),
  unit: z.string().trim().min(1, "Unité requise").max(30),
  targetQuantity: z.coerce.number().int().positive("La quantité doit être positive").max(1_000_000),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  image: z.enum(photoKeys),
});

export type NeedInput = z.infer<typeof needSchema>;
