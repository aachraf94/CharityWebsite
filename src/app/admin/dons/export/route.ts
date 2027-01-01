import { csvCell } from "@/lib/csv";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/session";

export async function GET() {
  await requireRole("ADMIN");

  const donations = await db.donation.findMany({
    where: { status: "CONFIRMED" },
    orderBy: [{ confirmedAt: "desc" }, { createdAt: "desc" }],
    include: { need: { select: { title: true, unit: true } } },
  });

  const rows = [
    ["Donateur", "E-mail", "Type", "Montant", "Quantité", "Besoin", "Unité", "Date du don", "Date de confirmation"],
    ...donations.map((donation) => [
      donation.donorName,
      donation.donorEmail,
      donation.type,
      donation.amount?.toString() ?? "",
      donation.quantity?.toString() ?? "",
      donation.need?.title ?? "",
      donation.need?.unit ?? "",
      donation.createdAt,
      donation.confirmedAt,
    ]),
  ];

  const csv = "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="dons-confirmes.csv"',
      "Cache-Control": "no-store",
    },
  });
}
