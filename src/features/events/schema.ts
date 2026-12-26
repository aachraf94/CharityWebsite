import { z } from "zod";
import { parseLocalDateTime } from "@/lib/format";
import { photoKeys } from "@/lib/images";

export const eventSchema = z.object({
  title: z.string().trim().min(3, "Titre trop court").max(120),
  description: z.string().trim().min(10, "Description trop courte").max(3000),
  location: z.string().trim().min(2, "Lieu requis").max(120),
  startsAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Date invalide")
    .transform(parseLocalDateTime)
    .refine((date) => date.getTime() > Date.now(), "La date doit être dans le futur"),
  capacity: z.coerce.number().int().positive("La capacité doit être positive").max(100_000),
  image: z.enum(photoKeys),
});

export const registrationSchema = z.object({
  eventId: z.string().min(1),
  fullName: z.string().trim().min(2, "Nom requis").max(100),
  email: z.email("E-mail invalide").trim().toLowerCase().max(255),
  phone: z.string().trim().max(20).optional(),
});

export type EventInput = z.infer<typeof eventSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;
