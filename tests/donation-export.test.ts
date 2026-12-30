import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/admin/dons/export/route";
import { listConfirmedDonationsForExport } from "@/features/donations/service";
import { Prisma } from "@/generated/prisma/client";
import { requireRole } from "@/lib/session";

vi.mock("@/lib/session", () => ({ requireRole: vi.fn() }));
vi.mock("@/features/donations/service", () => ({ listConfirmedDonationsForExport: vi.fn() }));

beforeEach(() => vi.clearAllMocks());

it("requires an administrator before reading donations", async () => {
  vi.mocked(requireRole).mockRejectedValueOnce(new Error("Not an admin"));
  await expect(GET()).rejects.toThrow("Not an admin");
  expect(requireRole).toHaveBeenCalledWith("ADMIN");
  expect(listConfirmedDonationsForExport).not.toHaveBeenCalled();
});

it("downloads a private CSV with a header even when there are no confirmations", async () => {
  vi.mocked(listConfirmedDonationsForExport).mockResolvedValueOnce([]);
  const response = await GET();
  expect(response.headers.get("Content-Type")).toBe("text/csv; charset=utf-8");
  expect(response.headers.get("Content-Disposition")).toBe('attachment; filename="dons-confirmes.csv"');
  expect(response.headers.get("Cache-Control")).toContain("no-store");
  expect(await response.text()).toBe(
    '"Référence","Confirmation (UTC)","Donateur","Type","Montant (DA)","Quantité","Unité","Besoin"\r\n',
  );
});

it("preserves amounts and in-kind details while quoting CSV and neutralizing formulas", async () => {
  const confirmedAt = new Date("2026-06-01T14:00:00Z");
  vi.mocked(listConfirmedDonationsForExport).mockResolvedValueOnce([
    {
      id: "one",
      confirmedAt,
      donorName: '=Test, "Équipe"\nA',
      type: "MONEY",
      amount: new Prisma.Decimal("100.50"),
      quantity: null,
      need: null,
    },
    {
      id: "two",
      confirmedAt,
      donorName: " \t+Test",
      type: "IN_KIND",
      amount: null,
      quantity: 3,
      need: { unit: "-pièces", title: "@Besoin" },
    },
  ]);
  const csv = await (await GET()).text();
  expect(csv).toContain(`"one","2026-06-01T14:00:00.000Z","'=Test, ""Équipe""\nA","Argent","100.50","","",""\r\n`);
  expect(csv).toContain(`"two","2026-06-01T14:00:00.000Z","' \t+Test","En nature","","3","'-pièces","'@Besoin"\r\n`);
});
