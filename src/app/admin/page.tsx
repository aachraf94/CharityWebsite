import Link from "next/link";
import type { ReactNode } from "react";
import { MonthlyDonations } from "@/components/monthly-donations";
import { Photo } from "@/components/photo";
import { Card, PageTitle, Progress } from "@/components/ui";
import { listUpcomingEvents } from "@/features/events/service";
import { getImpact } from "@/features/impact/service";
import { listNeeds } from "@/features/needs/service";
import { listStock } from "@/features/stock/service";
import { db } from "@/lib/db";
import { formatDate, formatMoney } from "@/lib/format";
import { requireRole } from "@/lib/session";

function Panel({ title, href, children }: { title: string; href?: string; children: ReactNode }) {
  return (
    <Card>
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold">{title}</h2>
        {href && (
          <Link href={href} className="text-sm font-semibold underline underline-offset-4">
            Voir tout
          </Link>
        )}
      </div>
      {children}
    </Card>
  );
}

const rowClass = "flex justify-between gap-4 border-b border-slate-100 py-3 last:border-0";

export default async function AdminPage() {
  await requireRole("ADMIN", "MEMBER");
  const [impact, needs, events, stock, pendingMembers, pendingDonations] = await Promise.all([
    getImpact(),
    listNeeds(),
    listUpcomingEvents(5),
    listStock(),
    db.user.count({ where: { status: "PENDING" } }),
    db.donation.count({ where: { status: "PLEDGED" } }),
  ]);
  const figures = [
    ["Montant collecté", formatMoney(impact.moneyRaised), "donation-box"],
    ["Dons à confirmer", pendingDonations, "giving"],
    ["Demandes d'adhésion", pendingMembers, "collection"],
    ["Besoins ouverts", impact.needsOpen, "volunteers"],
  ] as const;
  return (
    <>
      <PageTitle>Tableau de bord</PageTitle>
      <dl className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {figures.map(([label, value, image]) => (
          <div key={label} className="relative flex h-36 flex-col-reverse overflow-hidden rounded-2xl p-5 text-white">
            <Photo name={image} sizes="400px" />
            <div className="absolute inset-0 bg-ink/75" />
            <dt className="relative font-medium">{label}</dt>
            <dd className="relative text-3xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel title="Événements" href="/admin/evenements">
          <ul>
            {events.map((event) => (
              <li key={event.id} className={rowClass}>
                <span className="font-semibold">{event.title}</span>
                <span className="text-right">
                  {event.location} · {formatDate(event.startsAt)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Besoins" href="/admin/besoins">
          <ul className="space-y-4">
            {needs.slice(0, 5).map((need) => (
              <li key={need.id}>
                <Progress value={need.receivedQuantity} max={need.targetQuantity} label={need.title} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Stock" href="/admin/stock">
          <ul>
            {stock.slice(0, 6).map((item) => (
              <li key={item.id} className={rowClass}>
                <span className="font-semibold">{item.name}</span>
                <span>
                  {item.quantity} {item.unit}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Dons financiers">
          <MonthlyDonations rows={impact.monthly} />
        </Panel>
      </div>
    </>
  );
}
