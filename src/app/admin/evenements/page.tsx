import { archiveEventAction, createEventAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Field, PageTitle, Select, TextArea } from "@/components/ui";
import { listAllEvents } from "@/features/events/service";
import { formatDateTime } from "@/lib/format";
import { photos } from "@/lib/images";
import { requireRole } from "@/lib/session";

export default async function AdminEventsPage() {
  await requireRole("ADMIN", "MEMBER");
  const events = await listAllEvents();
  return (
    <>
      <PageTitle>Événements</PageTitle>
      <Card className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Nouvel événement</h2>
        <ActionForm action={createEventAction} submitLabel="Publier">
          <Field label="Titre" name="title" required maxLength={120} />
          <TextArea label="Description" name="description" required maxLength={3000} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Date et heure (Alger)" name="startsAt" type="datetime-local" required />
            <Field label="Lieu" name="location" required maxLength={120} />
            <Field label="Places" name="capacity" type="number" min={1} required />
          </div>
          <Select label="Photo" name="image" options={Object.entries(photos)} />
        </ActionForm>
      </Card>
      <div className="space-y-4">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-slate-600">
                {formatDateTime(event.startsAt)} · {event.location} · {event._count.registrations} / {event.capacity}{" "}
                inscrits
              </p>
              {event.registrations.length > 0 && (
                <details className="mt-2">
                  <summary className="cursor-pointer font-medium">Voir les participants</summary>
                  <ul className="mt-2 text-sm">
                    {event.registrations.map((person) => (
                      <li key={person.id}>
                        {[person.fullName, person.email, person.phone].filter(Boolean).join(" · ")}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
            {event.archivedAt ? (
              <span className="text-sm">Archivé</span>
            ) : (
              <ActionForm action={archiveEventAction} submitLabel="Archiver" secondary>
                <input type="hidden" name="id" value={event.id} />
              </ActionForm>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
