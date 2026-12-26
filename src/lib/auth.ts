import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { db } from "./db";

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
  plugins: [nextCookies()],
});
