import type { Metadata } from "next";
import { PhotoRow } from "@/components/photo-row";
import { Badge, ButtonLink, Container, Empty, PageTitle, Progress } from "@/components/ui";
import { priorityLabels } from "@/features/needs/labels";
import { listNeeds } from "@/features/needs/service";

export const metadata: Metadata = { title: "Nos besoins" };

export default async function NeedsPage() {
  const needs = await listNeeds();
  return (
    <Container>
      <PageTitle intro="Les besoins les plus urgents apparaissent en premier.">Nos besoins</PageTitle>
      {needs.length === 0 && <Empty>Aucun besoin ouvert pour le moment.</Empty>}
      <ul className="space-y-20">
        {needs.map((need) => (
          <PhotoRow key={need.id} image={need.image} title={need.title}>
            <p>
              <Badge>Priorité : {priorityLabels[need.priority].toLowerCase()}</Badge>
            </p>
            <p className="text-lg">{need.description}</p>
            <Progress
              value={need.receivedQuantity}
              max={need.targetQuantity}
              label={`${need.receivedQuantity} / ${need.targetQuantity} ${need.unit}`}
            />
            <ButtonLink href={`/don/nature?besoin=${need.id}`}>Faire un don</ButtonLink>
          </PhotoRow>
        ))}
      </ul>
    </Container>
  );
}
