import type { Metadata } from "next";
import { ImpactBanner } from "@/components/impact-banner";
import { MonthlyDonations } from "@/components/monthly-donations";
import { Card, Container, PageTitle } from "@/components/ui";
import { getImpact } from "@/features/impact/service";

export const metadata: Metadata = { title: "Impact" };

export default async function ImpactPage() {
  const { monthly } = await getImpact();
  return (
    <Container>
      <PageTitle intro="Seuls les dons confirmés à la réception sont comptés.">Notre impact</PageTitle>
      <ImpactBanner />
      <Card className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">Dons financiers sur 12 mois</h2>
        <MonthlyDonations rows={monthly} />
      </Card>
    </Container>
  );
}
