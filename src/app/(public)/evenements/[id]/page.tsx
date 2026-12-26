import { notFound } from "next/navigation";
import { registerToEventAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { EventFacts } from "@/components/event-facts";
import { Photo } from "@/components/photo";
import { Card, Container, Field, PageTitle } from "@/components/ui";
import { getEvent } from "@/features/events/service";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const event = await getEvent((await params).id);
  if (!event) notFound();
  const open = event._count.registrations < event.capacity && event.startsAt > new Date();
  return (
    <>
      <div className="relative h-72 md:h-[26rem]">
        <Photo name={event.image} sizes="100vw" />
      </div>
      <Container>
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div>
            <PageTitle>{event.title}</PageTitle>
            <EventFacts event={event} />
            <p className="mt-6 text-lg whitespace-pre-line">{event.description}</p>
          </div>
          <Card className="border-t-8 border-sand">
            <h2 className="mb-4 text-2xl font-bold">{open ? "S'inscrire" : "Inscriptions fermées"}</h2>
            {open && (
              <ActionForm action={registerToEventAction} submitLabel="S'inscrire">
                <input type="hidden" name="eventId" value={event.id} />
                <Field label="Nom complet" name="fullName" autoComplete="name" required maxLength={100} />
                <Field label="E-mail" name="email" type="email" autoComplete="email" required />
                <Field label="Téléphone (facultatif)" name="phone" type="tel" autoComplete="tel" maxLength={20} />
              </ActionForm>
            )}
          </Card>
        </div>
      </Container>
    </>
  );
}
