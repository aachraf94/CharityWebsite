import { describe, expect, it } from "vitest";
import { donationSchema } from "@/features/donations/schema";
import { eventSchema } from "@/features/events/schema";
import { stockMovementSchema } from "@/features/stock/schema";
import { runAction } from "@/lib/action";
import { formatMoney, parseLocalDateTime, slugify } from "@/lib/format";

describe("validation", () => {
  it("normalises the donor e-mail and drops unknown fields", () => {
    const result = donationSchema.parse({
      type: "MONEY",
      amount: "1500",
      donorName: "Sara",
      donorEmail: "Sara@Example.org",
      status: "CONFIRMED",
    });
    expect(result).toEqual({ type: "MONEY", amount: 1500, donorName: "Sara", donorEmail: "sara@example.org" });
  });

  it("requires a need for in-kind donations and a minimum amount", () => {
    const donor = { donorName: "Sara", donorEmail: "sara@example.org" };
    expect(donationSchema.safeParse({ type: "IN_KIND", quantity: 1, ...donor }).success).toBe(false);
    expect(donationSchema.safeParse({ type: "MONEY", amount: 10, ...donor }).success).toBe(false);
  });

  it("explains every error in French", async () => {
    const form = new FormData();
    for (const [name, value] of Object.entries({ type: "MONEY", amount: "20000000", donorName: "Sara" })) {
      form.set(name, value);
    }
    form.set("donorEmail", "sara@example.org");
    const state = await runAction(donationSchema, form, async () => "ok");
    expect(state?.errors?.join()).toMatch(/^Trop grand/);
  });

  it("rejects past events and empty stock movements", () => {
    const event = {
      title: "Collecte",
      description: "Une description",
      location: "Alger",
      capacity: 5,
      image: "giving",
    };
    expect(eventSchema.safeParse({ ...event, startsAt: "2020-01-01T10:00" }).success).toBe(false);
    expect(stockMovementSchema.safeParse({ itemId: "x", delta: 0, reason: "Aucun" }).success).toBe(false);
  });
});

describe("format", () => {
  it("reads local dates as Algiers time", () => {
    expect(parseLocalDateTime("2027-07-01T10:00").toISOString()).toBe("2027-07-01T09:00:00.000Z");
  });

  it("does not round the centimes of a donation", () => {
    expect(formatMoney(100.5)).toContain("100,50");
    expect(formatMoney(100)).not.toContain(",");
  });

  it("builds readable slugs", () => {
    expect(slugify("  Cœur & Espoir : l'été ! ")).toBe("coeur-espoir-l-ete");
  });
});
