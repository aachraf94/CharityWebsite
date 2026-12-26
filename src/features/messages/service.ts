import { db } from "@/lib/db";
import type { MessageInput } from "./schema";

export function sendMessage(input: MessageInput) {
  return db.contactMessage.create({ data: input });
}

export function listOpenMessages() {
  return db.contactMessage.findMany({ where: { handledAt: null }, orderBy: { createdAt: "asc" }, take: 100 });
}

export function closeMessage(id: string) {
  return db.contactMessage.update({ where: { id }, data: { handledAt: new Date() } });
}
