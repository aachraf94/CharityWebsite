import { cache } from "react";
import { db } from "@/lib/db";

/** Aggregated figures only: this is safe to show on public pages. Months are those of Algiers. */
export const getImpact = cache(async () => {
  const [money, donations, needsFulfilled, needsOpen, volunteers, participants, monthly] = await Promise.all([
    db.donation.aggregate({ where: { type: "MONEY", status: "CONFIRMED" }, _sum: { amount: true } }),
    db.donation.count({ where: { status: "CONFIRMED" } }),
    db.need.count({ where: { status: "FULFILLED" } }),
    db.need.count({ where: { status: "OPEN" } }),
    db.user.count({ where: { status: "APPROVED" } }),
    db.eventRegistration.count(),
    db.$queryRaw<{ month: string; total: number }[]>`
      SELECT to_char("confirmedAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Africa/Algiers', 'YYYY-MM') AS month,
             SUM("amount")::float AS total
      FROM "Donation"
      WHERE "type" = 'MONEY' AND "status" = 'CONFIRMED'
        AND "confirmedAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Africa/Algiers' >= date_trunc('month', now() AT TIME ZONE 'Africa/Algiers') - interval '11 months'
      GROUP BY 1 ORDER BY 1`,
  ]);
  return {
    moneyRaised: Number(money._sum.amount ?? 0),
    donations,
    needsFulfilled,
    needsOpen,
    volunteers,
    participants,
    monthly,
  };
});
