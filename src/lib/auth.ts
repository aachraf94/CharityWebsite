import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { profileSchema } from "@/features/auth/schema";
import { db } from "./db";

// The forms call the auth API directly, so their limits must be enforced here.
async function checkProfile(user: unknown) {
  if (!profileSchema.safeParse(user).success) throw new APIError("BAD_REQUEST", { message: "Invalid profile" });
}

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  user: {
    additionalFields: {
      phone: { type: "string", required: false },
      motivation: { type: "string", required: false },
      // `input: false` stops visitors from choosing their own role or status.
      role: { type: "string", defaultValue: "VOLUNTEER", input: false },
      status: { type: "string", defaultValue: "PENDING", input: false },
    },
  },
  databaseHooks: { user: { create: { before: checkProfile }, update: { before: checkProfile } } },
  plugins: [nextCookies()],
});
