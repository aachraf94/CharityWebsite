import type { Role } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import { DomainError } from "@/lib/errors";

export function listMembers() {
  return db.user.findMany({
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    select: { id: true, name: true, email: true, phone: true, motivation: true, role: true, status: true },
  });
}

export async function reviewMember(id: string, status: "APPROVED" | "REJECTED", role: Role, reviewerId: string) {
  if (id === reviewerId) throw new DomainError("Vous ne pouvez pas modifier votre propre compte.");
  await db.$transaction([
    db.user.update({ where: { id }, data: { status, role } }),
    // A rejected account is signed out everywhere.
    ...(status === "REJECTED" ? [db.session.deleteMany({ where: { userId: id } })] : []),
  ]);
}
