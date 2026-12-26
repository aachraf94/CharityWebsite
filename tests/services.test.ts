import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { cancelDonation, confirmDonation, pledgeDonation } from "@/features/donations/service";
import { registerToEvent } from "@/features/events/service";
import { closeMessage, listOpenMessages, sendMessage } from "@/features/messages/service";
import { createNeed, listNeeds } from "@/features/needs/service";
import { getPublishedPost, publishPost } from "@/features/posts/service";
import { createStockItem, moveStock } from "@/features/stock/service";
import { db } from "@/lib/db";

const donor = { donorName: "Test", donorEmail: "test@example.org" };
const newNeed = () =>
  createNeed({
    title: "Besoin test",
    description: "Description de test",
    unit: "pièces",
    targetQuantity: 10,
    priority: "LOW",
    image: "giving",
  });

afterAll(() => db.$disconnect());

describe("donations", () => {
  it("counts confirmed donations only, then closes the need at its target", async () => {
    const need = await newNeed();
    const first = await pledgeDonation({ type: "IN_KIND", needId: need.id, quantity: 4, ...donor });
    const second = await pledgeDonation({ type: "IN_KIND", needId: need.id, quantity: 6, ...donor });
    const progress = async () => (await listNeeds(["OPEN", "FULFILLED"])).find((n) => n.id === need.id);

    expect((await progress())?.receivedQuantity).toBe(0);
    await confirmDonation(first.id);
    expect(await progress()).toMatchObject({ receivedQuantity: 4, status: "OPEN" });
    await confirmDonation(second.id);
    expect(await progress()).toMatchObject({ receivedQuantity: 10, status: "FULFILLED" });
    await expect(pledgeDonation({ type: "IN_KIND", needId: need.id, quantity: 1, ...donor })).rejects.toThrow(
      "plus ouvert",
    );
  });

  it("processes a pledge only once", async () => {
    const donation = await pledgeDonation({ type: "MONEY", amount: 500, ...donor });
    await confirmDonation(donation.id);
    await expect(confirmDonation(donation.id)).rejects.toThrow("déjà été traité");
    await expect(cancelDonation(donation.id)).rejects.toThrow("déjà été traité");
  });

  it("rejects a value that does not match the type, even without validation", async () => {
    await expect(db.donation.create({ data: { type: "MONEY", quantity: 3, ...donor } })).rejects.toThrow();
  });
});

describe("events", () => {
  it("never exceeds the capacity with simultaneous registrations", async () => {
    const event = await db.event.create({
      data: {
        title: "Test",
        description: "Test",
        location: "Alger",
        startsAt: new Date(Date.now() + 86_400_000),
        capacity: 2,
      },
    });
    const results = await Promise.allSettled(
      Array.from({ length: 5 }, (_, i) =>
        registerToEvent({ eventId: event.id, fullName: `P${i}`, email: `p${i}@example.org` }),
      ),
    );
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(2);
    expect(await db.eventRegistration.count({ where: { eventId: event.id } })).toBe(2);
  });

  it("refuses duplicates and past events", async () => {
    const data = { title: "Test", description: "Test", location: "Alger", capacity: 5 };
    const future = await db.event.create({ data: { ...data, startsAt: new Date(Date.now() + 86_400_000) } });
    const past = await db.event.create({ data: { ...data, startsAt: new Date(Date.now() - 86_400_000) } });
    const person = { fullName: "Test", email: "same@example.org" };
    await registerToEvent({ eventId: future.id, ...person });
    await expect(registerToEvent({ eventId: future.id, ...person })).rejects.toThrow("déjà inscrite");
    await expect(registerToEvent({ eventId: past.id, ...person })).rejects.toThrow("fermées");
  });
});

describe("stock", () => {
  it("logs movements and never goes below zero", async () => {
    const item = await createStockItem({ name: `Article ${randomUUID()}`, unit: "pièces" });
    await moveStock({ itemId: item.id, delta: 5, reason: "Entrée" });
    await expect(moveStock({ itemId: item.id, delta: -6, reason: "Sortie" })).rejects.toThrow("insuffisant");
    await moveStock({ itemId: item.id, delta: -5, reason: "Sortie" });
    const after = await db.stockItem.findUniqueOrThrow({ where: { id: item.id }, include: { movements: true } });
    expect(after.quantity).toBe(0);
    expect(after.movements).toHaveLength(2);
  });
});

describe("posts", () => {
  it("gives a unique address to posts with the same title", async () => {
    const title = `Été solidaire ${randomUUID()}`;
    const content = "Un contenu de test assez long.";
    const [a, b] = [
      await publishPost({ title, content, image: "giving" }),
      await publishPost({ title, content, image: "giving" }),
    ];
    expect(a.slug).toMatch(/^ete-solidaire-/);
    expect(a.slug).not.toBe(b.slug);
    expect((await getPublishedPost(b.slug))?.id).toBe(b.id);
  });
});

describe("contact messages", () => {
  it("leaves the inbox once a message is handled", async () => {
    const { id } = await sendMessage({ name: "Sara", email: "sara@example.org", message: "Bonjour à toute l'équipe" });
    const isOpen = async () => (await listOpenMessages()).some((message) => message.id === id);
    expect(await isOpen()).toBe(true);
    await closeMessage(id);
    expect(await isOpen()).toBe(false);
  });
});
