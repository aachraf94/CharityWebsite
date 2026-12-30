import { db } from "@/lib/db";
import { DomainError } from "@/lib/errors";
import type { DonationInput } from "./schema";

/** Records a pledge. No payment is taken: an administrator confirms it on reception. */
export async function pledgeDonation(input: DonationInput) {
  if (input.type === "IN_KIND") {
    const need = await db.need.findUnique({ where: { id: input.needId }, select: { status: true } });
    if (need?.status !== "OPEN") throw new DomainError("Ce besoin n'est plus ouvert aux dons.");
  }
  return db.donation.create({ data: input });
}

/** Confirms a pledge once, and closes the related need when its target is reached. */
export function confirmDonation(id: string) {
  return db.$transaction(async (tx) => {
    const { count } = await tx.donation.updateMany({
      where: { id, status: "PLEDGED" },
      data: { status: "CONFIRMED", confirmedAt: new Date() },
    });
    if (count === 0) throw new DomainError("Ce don a déjà été traité.");

    const donation = await tx.donation.findUniqueOrThrow({ where: { id } });
    if (!donation.needId) return donation;

    // Lock the need so that two confirmations cannot both miss the target.
    await tx.$queryRaw`SELECT id FROM "Need" WHERE id = ${donation.needId} FOR UPDATE`;
    const need = await tx.need.findUniqueOrThrow({ where: { id: donation.needId } });
    const { _sum } = await tx.donation.aggregate({
      where: { needId: need.id, type: "IN_KIND", status: "CONFIRMED" },
      _sum: { quantity: true },
    });
    if (need.status === "OPEN" && (_sum.quantity ?? 0) >= need.targetQuantity) {
      await tx.need.update({ where: { id: need.id }, data: { status: "FULFILLED" } });
    }
    return donation;
  });
}

export async function cancelDonation(id: string) {
  const { count } = await db.donation.updateMany({
    where: { id, status: "PLEDGED" },
    data: { status: "CANCELLED" },
  });
  if (count === 0) throw new DomainError("Ce don a déjà été traité.");
}

/** Pledges come first, so that `take` never hides one that still needs a decision. */
export function listDonations(take = 100) {
  return db.donation.findMany({
    take,
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    include: { need: { select: { title: true, unit: true } } },
  });
}

/** Accounting needs all confirmations, not just the first page of donations. */
export function listConfirmedDonationsForExport() {
  return db.donation.findMany({
    where: { status: "CONFIRMED" },
    orderBy: [{ confirmedAt: "desc" }, { id: "asc" }],
    select: {
      id: true,
      confirmedAt: true,
      donorName: true,
      type: true,
      amount: true,
      quantity: true,
      need: { select: { unit: true, title: true } },
    },
  });
}
