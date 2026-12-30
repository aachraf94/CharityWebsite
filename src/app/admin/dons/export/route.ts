import { listConfirmedDonationsForExport } from "@/features/donations/service";
import { requireRole } from "@/lib/session";

function csvCell(value: string) {
  // Quoting alone does not stop spreadsheets from evaluating formulas.
  const text = /^\s*[=+@-]/.test(value) ? `'${value}` : value;
  return `"${text.replaceAll('"', '""')}"`;
}

function csvRow(cells: string[]) {
  return cells.map(csvCell).join(",") + "\r\n";
}

export async function GET() {
  await requireRole("ADMIN");
  const donations = await listConfirmedDonationsForExport();
  const header = csvRow([
    "Référence",
    "Confirmation (UTC)",
    "Donateur",
    "Type",
    "Montant (DA)",
    "Quantité",
    "Unité",
    "Besoin",
  ]);
  const rows = donations.map((donation) =>
    csvRow([
      donation.id,
      donation.confirmedAt?.toISOString() ?? "",
      donation.donorName,
      donation.type === "MONEY" ? "Argent" : "En nature",
      donation.amount?.toFixed(2) ?? "",
      donation.quantity?.toString() ?? "",
      donation.need?.unit ?? "",
      donation.need?.title ?? "",
    ]),
  );

  return new Response("\uFEFF" + header + rows.join(""), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="dons-confirmes.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
