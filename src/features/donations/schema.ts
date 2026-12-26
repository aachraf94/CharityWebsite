import { z } from "zod";

const donor = {
  donorName: z.string().trim().min(2, "Nom requis").max(100),
  donorEmail: z.email("E-mail invalide").trim().toLowerCase().max(255),
  message: z.string().trim().max(500).optional(),
};

export const donationSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("MONEY"),
    amount: z.coerce.number().min(100, "Montant minimum : 100 DA").max(10_000_000).multipleOf(0.01),
    ...donor,
  }),
  z.object({
    type: z.literal("IN_KIND"),
    needId: z.string().min(1, "Choisissez un besoin"),
    quantity: z.coerce.number().int().positive("La quantité doit être positive").max(1_000_000),
    ...donor,
  }),
]);

export type DonationInput = z.infer<typeof donationSchema>;
