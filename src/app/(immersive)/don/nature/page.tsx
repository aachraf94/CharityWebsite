import type { Metadata } from "next";
import { pledgeDonationAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { DonorFields, pledgeIntro } from "@/components/donor-fields";
import { Immersive } from "@/components/immersive";
import { Field, Select } from "@/components/ui";
import { listNeeds } from "@/features/needs/service";

export const metadata: Metadata = { title: "Répondre à un besoin" };

export default async function InKindDonationPage({ searchParams }: { searchParams: Promise<{ besoin?: string }> }) {
  const [needs, { besoin }] = await Promise.all([listNeeds(), searchParams]);
  const selected = needs.find((need) => need.id === besoin)?.id;
  return (
    <Immersive image="bg-meal" title="Répondre à un besoin" intro={pledgeIntro}>
      {needs.length === 0 ? (
        <p className="text-center">Aucun besoin ouvert pour le moment.</p>
      ) : (
        <ActionForm action={pledgeDonationAction} submitLabel="Promettre ce don">
          <input type="hidden" name="type" value="IN_KIND" />
          <Select
            label="Besoin"
            name="needId"
            defaultValue={selected}
            options={needs.map((need) => [need.id, `${need.title} (${need.unit})`])}
          />
          <Field label="Quantité" name="quantity" type="number" min={1} step={1} required />
          <DonorFields />
        </ActionForm>
      )}
    </Immersive>
  );
}
