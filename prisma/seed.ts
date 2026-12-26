import "dotenv/config";
import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import type { Prisma } from "../src/generated/prisma/client";
import { db } from "../src/lib/db";

const DAY = 24 * 60 * 60 * 1000;
const inDays = (days: number) => new Date(Date.now() + days * DAY);

// Every person and address below is fictional.
async function main() {
  const password = process.env.SEED_PASSWORD;
  if (process.env.NODE_ENV === "production") throw new Error("The seed is for local use only.");
  if (!password) throw new Error("Set SEED_PASSWORD in .env first (see .env.example).");
  if ((await db.user.count()) > 0) {
    console.log("The database already has data, nothing to do.");
    return;
  }

  const hash = await hashPassword(password);
  const demoUser = (data: Omit<Prisma.UserCreateInput, "id" | "accounts">) => {
    // The auth library expects the account ID of a password login to be the user ID.
    const id = randomUUID();
    const accounts = { create: { accountId: id, providerId: "credential", password: hash } };
    return db.user.create({ data: { ...data, id, accounts } });
  };
  const admin = await demoUser({
    name: "Amel Admin",
    email: "admin@example.org",
    role: "ADMIN",
    status: "APPROVED",
  });
  await demoUser({
    name: "Karim Membre",
    email: "member@example.org",
    role: "MEMBER",
    status: "APPROVED",
  });
  await demoUser({
    name: "Lina Candidate",
    email: "volunteer@example.org",
    motivation: "Je veux aider le week-end.",
  });

  const blankets = await db.need.create({
    data: {
      title: "Couvertures pour l'hiver",
      image: "child",
      description: "Des couvertures chaudes pour les familles accompagnées par l'association.",
      unit: "couvertures",
      targetQuantity: 100,
      priority: "URGENT",
      createdBy: { connect: { id: admin.id } },
      beneficiary: { create: { fullName: "Famille fictive", notes: "Donnée de démonstration" } },
    },
  });
  await db.need.createMany({
    data: [
      {
        title: "Fournitures scolaires",
        image: "children",
        description: "Cahiers, stylos et cartables pour la rentrée des enfants.",
        unit: "kits",
        targetQuantity: 60,
        priority: "HIGH",
        createdById: admin.id,
      },
      {
        title: "Colis alimentaires",
        image: "collection",
        description: "Des produits de base pour composer des colis mensuels.",
        unit: "colis",
        targetQuantity: 40,
        priority: "MEDIUM",
        createdById: admin.id,
      },
    ],
  });

  await db.donation.createMany({
    data: [
      {
        type: "IN_KIND",
        status: "CONFIRMED",
        quantity: 45,
        needId: blankets.id,
        donorName: "Donateur A",
        donorEmail: "a@example.org",
        confirmedAt: inDays(-3),
      },
      {
        type: "MONEY",
        status: "CONFIRMED",
        amount: 25000,
        donorName: "Donateur B",
        donorEmail: "b@example.org",
        confirmedAt: inDays(-70),
      },
      {
        type: "MONEY",
        status: "CONFIRMED",
        amount: 40000,
        donorName: "Donateur C",
        donorEmail: "c@example.org",
        confirmedAt: inDays(-38),
      },
      {
        type: "MONEY",
        status: "CONFIRMED",
        amount: 32000,
        donorName: "Donateur D",
        donorEmail: "d@example.org",
        confirmedAt: inDays(-5),
      },
      { type: "MONEY", status: "PLEDGED", amount: 5000, donorName: "Donateur E", donorEmail: "e@example.org" },
    ],
  });

  await db.event.createMany({
    data: [
      {
        title: "Collecte de vêtements",
        image: "collection",
        description: "Venez déposer et trier des vêtements avec l'équipe.",
        location: "Alger",
        startsAt: inDays(14),
        capacity: 40,
        createdById: admin.id,
      },
      {
        title: "Repas solidaire",
        image: "sharing",
        description: "Préparation et distribution de repas chauds.",
        location: "Oran",
        startsAt: inDays(30),
        capacity: 25,
        createdById: admin.id,
      },
      {
        title: "Distribution d'eau et de vêtements",
        image: "volunteers",
        description: "Une journée pour distribuer de l'eau, des vêtements chauds et des kits d'hygiène.",
        location: "Constantine",
        startsAt: inDays(45),
        capacity: 30,
        createdById: admin.id,
      },
    ],
  });
  await db.stockItem.create({
    data: {
      name: "Couvertures",
      unit: "pièces",
      quantity: 45,
      movements: { create: { delta: 45, reason: "Don confirmé", userId: admin.id } },
    },
  });
  await db.post.createMany({
    data: [
      {
        slug: "bienvenue",
        title: "Bienvenue chez Cœur Espoir",
        image: "giving",
        content:
          "Cette plateforme présente nos besoins, nos événements et l'impact de vos dons.\n\nMerci à toutes les personnes qui nous soutiennent.",
        publishedAt: inDays(-1),
        authorId: admin.id,
      },
      {
        slug: "preparer-une-collecte",
        title: "Préparer une collecte en trois étapes",
        image: "donation-box",
        content:
          "Une collecte réussie commence par une liste de besoins précise.\n\nViennent ensuite le choix d'un lieu facile d'accès et une petite équipe pour trier les dons sur place.",
        publishedAt: inDays(-12),
        authorId: admin.id,
      },
      {
        slug: "pourquoi-devenir-benevole",
        title: "Pourquoi devenir bénévole ?",
        image: "volunteers",
        content:
          "Quelques heures par mois suffisent pour aider.\n\nTri des vêtements, préparation des repas, accueil : chacun trouve une place dans l'équipe.",
        publishedAt: inDays(-25),
        authorId: admin.id,
      },
    ],
  });
  console.log("Demo data created.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
