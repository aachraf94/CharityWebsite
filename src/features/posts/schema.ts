import { z } from "zod";
import { photoKeys } from "@/lib/images";

export const postSchema = z.object({
  title: z.string().trim().min(3, "Titre trop court").max(120),
  content: z.string().trim().min(20, "Contenu trop court").max(20_000),
  image: z.enum(photoKeys),
});

export type PostInput = z.infer<typeof postSchema>;
