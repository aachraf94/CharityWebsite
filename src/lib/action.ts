import { z } from "zod";
import { DomainError } from "./errors";

// Rules without their own message must not fall back to English.
z.config(z.locales.fr());

export type ActionState = { ok: boolean; message: string; errors?: string[] } | null;

/** Validates a form, runs the handler and turns expected failures into messages. */
export async function runAction<T extends z.ZodType>(
  schema: T,
  formData: FormData,
  handler: (input: z.output<T>) => Promise<string>,
): Promise<ActionState> {
  // Empty optional fields arrive as "" and are treated as missing.
  const values = Object.fromEntries([...formData].filter(([, value]) => value !== ""));
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Vérifiez le formulaire.",
      errors: [...new Set(parsed.error.issues.map((issue) => issue.message))],
    };
  }
  try {
    return { ok: true, message: await handler(parsed.data) };
  } catch (error) {
    if (error instanceof DomainError) return { ok: false, message: error.message };
    console.error(error);
    return { ok: false, message: "Une erreur est survenue. Réessayez plus tard." };
  }
}
