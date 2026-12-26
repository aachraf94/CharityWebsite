"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { reviewMember } from "@/features/auth/service";
import { cancelDonation, confirmDonation } from "@/features/donations/service";
import { eventSchema } from "@/features/events/schema";
import { archiveEvent, createEvent } from "@/features/events/service";
import { closeMessage } from "@/features/messages/service";
import { needSchema } from "@/features/needs/schema";
import { archiveNeed, createNeed } from "@/features/needs/service";
import { postSchema } from "@/features/posts/schema";
import { deletePost, publishPost } from "@/features/posts/service";
import { stockItemSchema, stockMovementSchema } from "@/features/stock/schema";
import { createStockItem, moveStock } from "@/features/stock/service";
import { runAction, type ActionState } from "@/lib/action";
import { requireRole } from "@/lib/session";

const idSchema = z.object({ id: z.string().min(1) });

export async function reviewMemberAction(_: ActionState, formData: FormData) {
  const admin = await requireRole("ADMIN");
  const schema = idSchema.extend({
    status: z.enum(["APPROVED", "REJECTED"]),
    role: z.enum(["VOLUNTEER", "MEMBER", "ADMIN"]),
  });
  return runAction(schema, formData, async ({ id, status, role }) => {
    await reviewMember(id, status, role, admin.id);
    revalidatePath("/admin/membres");
    return "Compte mis à jour.";
  });
}

export async function createNeedAction(_: ActionState, formData: FormData) {
  const user = await requireRole("ADMIN", "MEMBER");
  return runAction(needSchema, formData, async (input) => {
    await createNeed(input, user.id);
    revalidatePath("/admin/besoins");
    return "Besoin publié.";
  });
}

export async function archiveNeedAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN", "MEMBER");
  return runAction(idSchema, formData, async ({ id }) => {
    await archiveNeed(id);
    revalidatePath("/admin/besoins");
    return "Besoin archivé.";
  });
}

export async function reviewDonationAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN");
  const schema = idSchema.extend({ decision: z.enum(["confirm", "cancel"]) });
  return runAction(schema, formData, async ({ id, decision }) => {
    await (decision === "confirm" ? confirmDonation(id) : cancelDonation(id));
    revalidatePath("/admin/dons");
    return decision === "confirm" ? "Don confirmé." : "Don annulé.";
  });
}

export async function createEventAction(_: ActionState, formData: FormData) {
  const user = await requireRole("ADMIN", "MEMBER");
  return runAction(eventSchema, formData, async (input) => {
    await createEvent(input, user.id);
    revalidatePath("/admin/evenements");
    return "Événement publié.";
  });
}

export async function archiveEventAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN", "MEMBER");
  return runAction(idSchema, formData, async ({ id }) => {
    await archiveEvent(id);
    revalidatePath("/admin/evenements");
    return "Événement archivé.";
  });
}

export async function createStockItemAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN", "MEMBER");
  return runAction(stockItemSchema, formData, async (input) => {
    await createStockItem(input);
    revalidatePath("/admin/stock");
    return "Article ajouté.";
  });
}

export async function moveStockAction(_: ActionState, formData: FormData) {
  const user = await requireRole("ADMIN", "MEMBER");
  return runAction(stockMovementSchema, formData, async (input) => {
    await moveStock(input, user.id);
    revalidatePath("/admin/stock");
    return "Mouvement enregistré.";
  });
}

export async function publishPostAction(_: ActionState, formData: FormData) {
  const user = await requireRole("ADMIN", "MEMBER");
  return runAction(postSchema, formData, async (input) => {
    await publishPost(input, user.id);
    revalidatePath("/admin/articles");
    return "Article publié.";
  });
}

export async function deletePostAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN");
  return runAction(idSchema, formData, async ({ id }) => {
    await deletePost(id);
    revalidatePath("/admin/articles");
    return "Article supprimé.";
  });
}

export async function closeMessageAction(_: ActionState, formData: FormData) {
  await requireRole("ADMIN");
  return runAction(idSchema, formData, async ({ id }) => {
    await closeMessage(id);
    revalidatePath("/admin/messages");
    return "Message traité.";
  });
}
