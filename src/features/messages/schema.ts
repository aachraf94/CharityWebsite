import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(2, "Nom requis").max(100),
  email: z.email("E-mail invalide").trim().toLowerCase().max(255),
  message: z.string().trim().min(10, "Message trop court").max(2000),
});

export type MessageInput = z.infer<typeof messageSchema>;
