import { describe, expect, it } from "vitest";
import { csvCell } from "@/lib/csv";

describe("csvCell", () => {
  it("quotes values and escapes embedded quotes", () => {
    expect(csvCell('Donation for "food"')).toBe('"Donation for ""food"""');
  });

  it.each(["=1+1", "+SUM(A1:A2)", "-1+2", "@SUM(A1)", "  =1+1"])(
    "neutralizes spreadsheet formulas beginning with %s",
    (value) => {
      expect(csvCell(value)).toBe(`"'${value}"`);
    },
  );

  it("formats dates as ISO strings and empty values as empty cells", () => {
    expect(csvCell(new Date("2026-01-02T03:04:05.000Z"))).toBe('"2026-01-02T03:04:05.000Z"');
    expect(csvCell(null)).toBe('""');
  });
});
