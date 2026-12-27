import { notFound } from "next/navigation";
import { ButtonLink, Card, Empty, PageTitle } from "@/components/ui";
import { getStockHistory } from "@/features/stock/service";
import { formatDateTime } from "@/lib/format";
import { requireRole } from "@/lib/session";

export default async function StockHistoryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN", "MEMBER");
  const item = await getStockHistory((await params).id);
  if (!item) notFound();

  return (
    <>
      <PageTitle intro={`Stock actuel : ${item.quantity} ${item.unit}`}>
        Historique · <span className="wrap-anywhere">{item.name}</span>
      </PageTitle>
      {item.movements.length === 0 ? (
        <Empty>Aucun mouvement pour cet article.</Empty>
      ) : (
        <ol className="space-y-3">
          {item.movements.map((movement) => (
            <li key={movement.id}>
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <time dateTime={movement.createdAt.toISOString()}>{formatDateTime(movement.createdAt)}</time>
                  <span className="font-semibold">
                    {movement.delta > 0 && "+"}
                    {movement.delta} {item.unit}
                  </span>
                </div>
                <p className="mt-2 wrap-anywhere">{movement.reason}</p>
                <p className="mt-1 text-sm text-slate-600 wrap-anywhere">
                  Auteur : {movement.user?.name ?? "Non renseigné"}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      )}
      <div className="mt-6">
        <ButtonLink href="/admin/stock" variant="secondary">
          Retour au stock
        </ButtonLink>
      </div>
    </>
  );
}
