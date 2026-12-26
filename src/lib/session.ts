import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Role } from "@/generated/prisma/enums";
import { auth } from "./auth";
import { db } from "./db";

/** Reads the account from the database so that role changes apply immediately. */
export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return db.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true, status: true },
  });
});

export async function requireUser() {
  return (await getCurrentUser()) ?? redirect("/connexion");
}

/** Every admin page and every admin action must call this: layouts are not a security boundary. */
export async function requireRole(...roles: Role[]) {
  const user = await requireUser();
  if (user.status !== "APPROVED" || !roles.includes(user.role)) redirect("/espace");
  return user;
}
