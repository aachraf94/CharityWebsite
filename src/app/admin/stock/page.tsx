import { createStockItemAction, moveStockAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { ButtonLink, Card, Empty, Field, PageTitle, Select } from "@/components/ui";
import { listStock } from "@/features/stock/service";
import { formatDate } from "@/lib/format";
import { requireRole } from "@/lib/session";

export default async function AdminStockPage() {
  await requireRole("ADMIN", "MEMBER");
  const items = await listStock();
  return (
    <>
      <PageTitle intro="Chaque entrée ou sortie est conservée dans l'historique.">Stock</PageTitle>
      <div className="mb-8 grid items-start gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-xl font-semibold">Mouvement</h2>
          {items.length === 0 ? (
            <Empty>Ajoutez d&apos;abord un article.</Empty>
          ) : (
            <ActionForm action={moveStockAction} submitLabel="Enregistrer">
              <Select label="Article" name="itemId" options={items.map((item) => [item.id, item.name])} />
              <Field label="Variation (négative pour une sortie)" name="delta" type="number" step={1} required />
              <Field label="Motif" name="reason" required maxLength={200} />
            </ActionForm>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-semibold">Nouvel article</h2>
          <ActionForm action={createStockItemAction} submitLabel="Ajouter">
            <Field label="Nom" name="name" required maxLength={80} />
            <Field label="Unité" name="unit" required maxLength={30} />
          </ActionForm>
        </Card>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-semibold">{item.name}</span>
            <span>
              {item.quantity} {item.unit}
              {item.movements[0] && ` · dernier mouvement le ${formatDate(item.movements[0].createdAt)}`}
            </span>
            <ButtonLink variant="secondary" href={`/admin/stock/${item.id}`}>
              Historique<span className="sr-only"> de {item.name}</span>
            </ButtonLink>
          </Card>
        ))}
      </div>
    </>
  );
}
