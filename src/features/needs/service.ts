import type { NeedStatus } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import type { NeedInput } from "./schema";

/** Lists needs with the quantity already covered by confirmed in-kind donations. */
export async function listNeeds(statuses: NeedStatus[] = ["OPEN"], priority?: NeedInput["priority"]) {
  const needs = await db.need.findMany({
    where: { status: { in: statuses }, priority },
    orderBy: [{ priority: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      description: true,
      unit: true,
      targetQuantity: true,
      priority: true,
      status: true,
      image: true,
    },
  });
  const totals = await db.donation.groupBy({
    by: ["needId"],
    where: { needId: { in: needs.map((need) => need.id) }, type: "IN_KIND", status: "CONFIRMED" },
    _sum: { quantity: true },
  });
  const received = new Map(totals.map((row) => [row.needId, row._sum.quantity ?? 0]));
  return needs.map((need) => ({ ...need, receivedQuantity: received.get(need.id) ?? 0 }));
}

export type NeedWithProgress = Awaited<ReturnType<typeof listNeeds>>[number];

export function createNeed(input: NeedInput, createdById?: string) {
  return db.need.create({ data: { ...input, createdById } });
}

export function archiveNeed(id: string) {
  return db.need.update({ where: { id }, data: { status: "ARCHIVED" } });
}
