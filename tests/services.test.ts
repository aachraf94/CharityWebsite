import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import {
  cancelDonation,
  confirmDonation,
  listConfirmedDonationsForExport,
  listDonations,
  pledgeDonation,
} from "@/features/donations/service";
import { registerToEvent } from "@/features/events/service";
import { getImpact } from "@/features/impact/service";
import { closeMessage, listOpenMessages, sendMessage } from "@/features/messages/service";
import { archiveNeed, createNeed, listNeeds } from "@/features/needs/service";
import { getPublishedPost, publishPost } from "@/features/posts/service";
import { createStockItem, getStockHistory, moveStock } from "@/features/stock/service";
import type { Priority } from "@/generated/prisma/enums";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const donor = { donorName: "Test", donorEmail: "test@example.org" };
const newNeed = (priority: Priority = "LOW") =>
  createNeed({
    title: "Besoin test",
    description: "Description de test",
    unit: "pièces",
    targetQuantity: 10,
    priority,
    image: "giving",
  });

afterAll(() => db.$disconnect());

describe("needs", () => {
  it("filters open needs by priority without hiding other priorities from the full list", async () => {
    const urgent = await newNeed("URGENT");
    const low = await newNeed("LOW");
    const archived = await newNeed("URGENT");
    await archiveNeed(archived.id);

    const filtered = (await listNeeds(["OPEN"], "URGENT")).map((need) => need.id);
    expect(filtered).toContain(urgent.id);
    expect(filtered).not.toContain(low.id);
    expect(filtered).not.toContain(archived.id);

    const all = (await listNeeds()).map((need) => need.id);
    expect(all).toEqual(expect.arrayContaining([urgent.id, low.id]));
    expect(all).not.toContain(archived.id);
  });
});

describe("donations", () => {
  it("exports only confirmed donations, without contact details or messages", async () => {
    const pledge = () => pledgeDonation({ type: "MONEY", amount: 500, message: "Private", ...donor });
    const pending = await pledge();
    const cancelled = await pledge();
    const confirmed = await pledge();
    await cancelDonation(cancelled.id);
    await confirmDonation(confirmed.id);

    const rows = await listConfirmedDonationsForExport();
    const row = rows.find(({ id }) => id === confirmed.id);
    expect(row).toBeDefined();
    expect(row).not.toHaveProperty("donorEmail");
    expect(row).not.toHaveProperty("message");
    expect(rows.some(({ id }) => id === pending.id || id === cancelled.id)).toBe(false);
  });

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

  it("keeps an old pledge visible behind newer donations that are already processed", async () => {
    const pledge = await db.donation.create({
      data: { type: "MONEY", amount: 500, createdAt: new Date("2000-01-01"), ...donor },
    });
    const newer = await pledgeDonation({ type: "MONEY", amount: 500, ...donor });
    await confirmDonation(newer.id);
    const pledged = await db.donation.count({ where: { status: "PLEDGED" } });
    expect((await listDonations(pledged)).map((donation) => donation.id)).toContain(pledge.id);
  });

  it("counts a donation in its month in Algiers, not in UTC", async () => {
    const algiersNow = new Date(Date.now() + 3_600_000);
    const month = algiersNow.toISOString().slice(0, 7);
    // 00:30 in Algiers on the first day of the month is still the previous month in UTC.
    const confirmedAt = new Date(`${month}-01T00:30:00+01:00`);
    const total = async () => (await getImpact()).monthly.find((row) => row.month === month)?.total ?? 0;
    const before = await total();
    await db.donation.create({ data: { type: "MONEY", status: "CONFIRMED", amount: 700, confirmedAt, ...donor } });
    expect(await total()).toBe(before + 700);
  });

  it("rejects a value that does not match the type, even without validation", async () => {
    await expect(db.donation.create({ data: { type: "MONEY", quantity: 3, ...donor } })).rejects.toThrow();
  });
});

describe("accounts", () => {
  it("limits what a sign-up can store, even without the form", async () => {
    const signUp = (extra: object) =>
      auth.api.signUpEmail({
        body: { name: "Test", email: `${randomUUID()}@example.org`, password: "long-enough-password", ...extra },
      });
    await expect(signUp({ motivation: "a".repeat(501) })).rejects.toThrow("Invalid profile");
    await expect(signUp({ name: "a".repeat(101) })).rejects.toThrow("Invalid profile");
    const { user } = await signUp({ motivation: "Je veux aider." });
    expect(await db.user.findUnique({ where: { id: user.id } })).toMatchObject({
      role: "VOLUNTEER",
      status: "PENDING",
    });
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
  it("shows only this item's movements, newest first, with just the author's name", async () => {
    const item = await createStockItem({ name: `Article ${randomUUID()}`, unit: "pièces" });
    const other = await createStockItem({ name: `Article ${randomUUID()}`, unit: "pièces" });
    const user = await db.user.create({ data: { name: "Test", email: `${randomUUID()}@example.invalid` } });
    const first = await moveStock({ itemId: item.id, delta: 5, reason: "Don" });
    const earlier = new Date("2025-04-12T08:00:00Z");
    await db.stockMovement.update({ where: { id: first.id }, data: { createdAt: earlier } });
    const last = await moveStock({ itemId: item.id, delta: -2, reason: "Distribution" }, user.id);
    await moveStock({ itemId: other.id, delta: 7, reason: "Autre article" });

    const history = await getStockHistory(item.id);
    expect(history).toMatchObject({ name: item.name, quantity: 3, unit: item.unit });
    expect(history?.movements).toEqual([
      { id: last.id, createdAt: last.createdAt, delta: -2, reason: "Distribution", user: { name: user.name } },
      { id: first.id, createdAt: earlier, delta: 5, reason: "Don", user: null },
    ]);
  });

  it("distinguishes an item without movements from a missing item", async () => {
    const item = await createStockItem({ name: `Article ${randomUUID()}`, unit: "pièces" });
    expect((await getStockHistory(item.id))?.movements).toEqual([]);
    expect(await getStockHistory(randomUUID())).toBeNull();
  });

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
