import { formatMoney } from "@/lib/format";
import { Empty } from "./ui";

const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

export function MonthlyDonations({ rows }: { rows: { month: string; total: number }[] }) {
  if (rows.length === 0) return <Empty>Aucun don financier confirmé sur la période.</Empty>;
  const highest = Math.max(...rows.map((row) => row.total));
  return (
    <ul className="space-y-4">
      {rows.map((row) => (
        <li key={row.month}>
          <p className="mb-1 flex justify-between gap-3">
            <span>{monthName.format(new Date(`${row.month}-01`))}</span>
            <span className="font-semibold">{formatMoney(row.total)}</span>
          </p>
          <div aria-hidden className="h-4 rounded-r bg-ink" style={{ width: `${(row.total / highest) * 100}%` }} />
        </li>
      ))}
    </ul>
  );
}
