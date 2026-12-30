import { reviewDonationAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Badge, Card, Empty, PageTitle, secondaryButtonClass, Select } from "@/components/ui";
import { listDonations } from "@/features/donations/service";
import { formatDate, formatMoney } from "@/lib/format";
import { requireRole } from "@/lib/session";

const statusLabels = { PLEDGED: "Promis", CONFIRMED: "Confirmé", CANCELLED: "Annulé" } as const;

export default async function AdminDonationsPage() {
  await requireRole("ADMIN");
  const donations = await listDonations();
  return (
    <>
      <PageTitle intro="Confirmez un don seulement après l'avoir reçu.">Dons</PageTitle>
      <a href="/admin/dons/export" download className={`${secondaryButtonClass} mb-6`}>
        Télécharger les dons confirmés (CSV)
      </a>
      {donations.length === 0 && <Empty>Aucun don pour le moment.</Empty>}
      <div className="space-y-4">
        {donations.map((donation) => (
          <Card key={donation.id} className="grid gap-4 lg:grid-cols-2">
            <div>
              <p className="flex flex-wrap items-center gap-2 font-semibold">
                {donation.amount
                  ? formatMoney(Number(donation.amount))
                  : `${donation.quantity} ${donation.need?.unit ?? "unités"}`}
                <Badge>{statusLabels[donation.status]}</Badge>
              </p>
              <p className="text-sm text-slate-600">
                {donation.donorName} · {donation.donorEmail} · {formatDate(donation.createdAt)}
              </p>
              {donation.need && <p className="mt-1">{donation.need.title}</p>}
              {donation.message && <p className="mt-2 italic">{donation.message}</p>}
            </div>
            {donation.status === "PLEDGED" && (
              <ActionForm
                action={reviewDonationAction}
                submitLabel="Valider"
                secondary
                className="flex flex-wrap items-end gap-3"
              >
                <input type="hidden" name="id" value={donation.id} />
                <Select
                  label="Décision"
                  name="decision"
                  options={[
                    ["confirm", "Confirmer la réception"],
                    ["cancel", "Annuler"],
                  ]}
                />
              </ActionForm>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
