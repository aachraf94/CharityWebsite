import type { Metadata } from "next";
import { PhotoRow } from "@/components/photo-row";
import { Badge, ButtonLink, Container, Empty, PageTitle, Progress } from "@/components/ui";
import { priorityLabels } from "@/features/needs/labels";
import { needSchema } from "@/features/needs/schema";
import { listNeeds } from "@/features/needs/service";

export const metadata: Metadata = { title: "Nos besoins" };

const filters = [["", "Toutes les priorités"], ...Object.entries(priorityLabels).reverse()];

export default async function NeedsPage({ searchParams }: { searchParams: Promise<{ priorite?: string | string[] }> }) {
  const { priorite } = await searchParams;
  const priority = needSchema.shape.priority.safeParse(priorite).data;
  const needs = await listNeeds(["OPEN"], priority);

  return (
    <Container>
      <PageTitle intro="Les besoins les plus urgents apparaissent en premier.">Nos besoins</PageTitle>
      <nav aria-label="Filtrer par priorité" className="mb-10 flex flex-wrap gap-3">
        {filters.map(([value, label]) => {
          const active = value === (priority ?? "");
          return (
            <ButtonLink
              key={value}
              href={value ? `/besoins?priorite=${value}` : "/besoins"}
              variant={active ? "primary" : "secondary"}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </ButtonLink>
          );
        })}
      </nav>
      {needs.length === 0 && (
        <Empty>{priority ? "Aucun besoin ouvert pour cette priorité." : "Aucun besoin ouvert pour le moment."}</Empty>
      )}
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
