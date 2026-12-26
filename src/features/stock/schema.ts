import { z } from "zod";

export const stockItemSchema = z.object({
  name: z.string().trim().min(2, "Nom requis").max(80),
  unit: z.string().trim().min(1, "Unité requise").max(30),
});

export const stockMovementSchema = z.object({
  itemId: z.string().min(1, "Choisissez un article"),
  delta: z.coerce
    .number()
    .int()
    .min(-1_000_000)
    .max(1_000_000)
    .refine((value) => value !== 0, "La variation ne peut pas être nulle"),
  reason: z.string().trim().min(3, "Motif requis").max(200),
});

export type StockItemInput = z.infer<typeof stockItemSchema>;
export type StockMovementInput = z.infer<typeof stockMovementSchema>;
