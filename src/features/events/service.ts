import { db } from "@/lib/db";
import { DomainError } from "@/lib/errors";
import type { EventInput, RegistrationInput } from "./schema";

const withCount = { _count: { select: { registrations: true } } } as const;

export function listUpcomingEvents(take?: number) {
  return db.event.findMany({
    where: { archivedAt: null, startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
    include: withCount,
    take,
  });
}

export function listAllEvents() {
  return db.event.findMany({
    orderBy: { startsAt: "desc" },
    include: { ...withCount, registrations: { orderBy: { createdAt: "asc" } } },
  });
}

export function getEvent(id: string) {
  return db.event.findFirst({ where: { id, archivedAt: null }, include: withCount });
}

export function createEvent(input: EventInput, createdById?: string) {
  return db.event.create({ data: { ...input, createdById } });
}

export function archiveEvent(id: string) {
  return db.event.update({ where: { id }, data: { archivedAt: new Date() } });
}

/** Registers a participant without ever exceeding the capacity of the event. */
export function registerToEvent({ eventId, ...participant }: RegistrationInput) {
  return db.$transaction(async (tx) => {
    // Registrations to the same event wait for each other here.
    await tx.$queryRaw`SELECT id FROM "Event" WHERE id = ${eventId} FOR UPDATE`;
    const event = await tx.event.findUnique({ where: { id: eventId }, include: withCount });

    if (!event || event.archivedAt || event.startsAt <= new Date()) {
      throw new DomainError("Les inscriptions à cet événement sont fermées.");
    }
    const existing = await tx.eventRegistration.findUnique({
      where: { eventId_email: { eventId, email: participant.email } },
    });
    if (existing) throw new DomainError("Cette adresse est déjà inscrite à l'événement.");
    if (event._count.registrations >= event.capacity) {
      throw new DomainError("Cet événement est complet.");
    }
    return tx.eventRegistration.create({ data: { ...participant, eventId } });
  });
}
