import type { Metadata } from "next";
import { Immersive } from "@/components/immersive";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Faire un don" };

export default function DonationChoicePage() {
  return (
    <Immersive image="bg-team" title="Donation" intro="Quel type de don voulez-vous faire ?">
      <div className="flex flex-wrap justify-center gap-5">
        <ButtonLink href="/don/argent">Don d&apos;argent</ButtonLink>
        <ButtonLink href="/don/nature">Répondre à un besoin</ButtonLink>
      </div>
    </Immersive>
  );
}
