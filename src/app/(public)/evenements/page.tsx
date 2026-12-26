import type { Metadata } from "next";
import { EventFacts } from "@/components/event-facts";
import { PhotoRow } from "@/components/photo-row";
import { ButtonLink, Container, Empty, PageTitle } from "@/components/ui";
import { listUpcomingEvents } from "@/features/events/service";

export const metadata: Metadata = { title: "Événements" };

export default async function EventsPage() {
  const events = await listUpcomingEvents();
  return (
    <Container>
      <PageTitle intro="Collectes, repas et actions de terrain : venez participer.">Nos événements</PageTitle>
      {events.length === 0 && <Empty>Aucun événement prévu pour le moment.</Empty>}
      <ul className="space-y-20">
        {events.map((event) => (
          <PhotoRow key={event.id} image={event.image} title={event.title}>
            <EventFacts event={event} />
            <p className="text-lg">{event.description}</p>
            <ButtonLink href={`/evenements/${event.id}`}>S&apos;inscrire</ButtonLink>
          </PhotoRow>
        ))}
      </ul>
    </Container>
  );
}
