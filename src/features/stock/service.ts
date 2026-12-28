import { db } from "@/lib/db";
import { DomainError } from "@/lib/errors";
import type { StockItemInput, StockMovementInput } from "./schema";

export function listStock() {
  return db.stockItem.findMany({
    orderBy: { name: "asc" },
    include: { movements: { orderBy: { createdAt: "desc" }, take: 1 } },
  });
}

export function getStockHistory(id: string) {
  return db.stockItem.findUnique({
    where: { id },
    select: {
      name: true,
      quantity: true,
      unit: true,
      movements: {
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        select: { id: true, createdAt: true, delta: true, reason: true, user: { select: { name: true } } },
      },
    },
  });
}

export async function createStockItem(input: StockItemInput) {
  const existing = await db.stockItem.findUnique({ where: { name: input.name } });
  if (existing) throw new DomainError("Cet article existe déjà.");
  return db.stockItem.create({ data: input });
}

/** Applies a movement and logs it. The stock can never become negative. */
export function moveStock({ itemId, delta, reason }: StockMovementInput, userId?: string) {
  return db.$transaction(async (tx) => {
    const { count } = await tx.stockItem.updateMany({
      where: { id: itemId, quantity: { gte: -delta } },
      data: { quantity: { increment: delta } },
    });
    if (count === 0) throw new DomainError("Stock insuffisant pour cette sortie.");
    return tx.stockMovement.create({ data: { itemId, delta, reason, userId } });
  });
}
