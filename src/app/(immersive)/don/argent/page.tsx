import type { Metadata } from "next";
import { pledgeDonationAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { DonorFields, pledgeIntro } from "@/components/donor-fields";
import { Immersive } from "@/components/immersive";
import { Field } from "@/components/ui";

export const metadata: Metadata = { title: "Don d'argent" };

export default function MoneyDonationPage() {
  return (
    <Immersive image="bg-donation" title="Don d'argent" intro={pledgeIntro}>
      <ActionForm action={pledgeDonationAction} submitLabel="Promettre ce don">
        <input type="hidden" name="type" value="MONEY" />
        <Field label="Montant (DA)" name="amount" type="number" min={100} step="0.01" required />
        <DonorFields />
      </ActionForm>
    </Immersive>
  );
}
