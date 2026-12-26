import { archiveNeedAction, createNeedAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Field, PageTitle, Progress, Select, TextArea } from "@/components/ui";
import { priorityLabels } from "@/features/needs/labels";
import { listNeeds } from "@/features/needs/service";
import { photos } from "@/lib/images";
import { requireRole } from "@/lib/session";

export default async function AdminNeedsPage() {
  await requireRole("ADMIN", "MEMBER");
  const needs = await listNeeds(["OPEN", "FULFILLED"]);
  return (
    <>
      <PageTitle>Besoins</PageTitle>
      <Card className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Nouveau besoin</h2>
        <ActionForm action={createNeedAction} submitLabel="Publier">
          <Field label="Titre" name="title" required maxLength={120} />
          <TextArea label="Description" name="description" required maxLength={2000} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Quantité" name="targetQuantity" type="number" min={1} required />
            <Field label="Unité" name="unit" placeholder="kits" required maxLength={30} />
            <Select label="Priorité" name="priority" defaultValue="MEDIUM" options={Object.entries(priorityLabels)} />
          </div>
          <Select label="Photo" name="image" options={Object.entries(photos)} />
        </ActionForm>
      </Card>
      <div className="space-y-4">
        {needs.map((need) => (
          <Card key={need.id} className="space-y-3">
            <p className="font-semibold">
              {need.title} {need.status === "FULFILLED" && "· couvert"}
            </p>
            <Progress
              value={need.receivedQuantity}
              max={need.targetQuantity}
              label={`${need.receivedQuantity} / ${need.targetQuantity} ${need.unit}`}
            />
            <ActionForm action={archiveNeedAction} submitLabel="Archiver" secondary>
              <input type="hidden" name="id" value={need.id} />
            </ActionForm>
          </Card>
        ))}
      </div>
    </>
  );
}
