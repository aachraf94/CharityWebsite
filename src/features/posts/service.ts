import { db } from "@/lib/db";
import { slugify } from "@/lib/format";
import type { PostInput } from "./schema";

const author = { author: { select: { name: true } } } as const;

export function listPublishedPosts(take?: number) {
  return db.post.findMany({
    where: { publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    include: author,
    take,
  });
}

export function getPublishedPost(slug: string) {
  return db.post.findFirst({ where: { slug, publishedAt: { lte: new Date() } }, include: author });
}

export async function publishPost(input: PostInput, authorId?: string) {
  const base = slugify(input.title) || "article";
  const taken = await db.post.findUnique({ where: { slug: base }, select: { id: true } });
  const slug = taken ? `${base}-${Date.now().toString(36)}` : base;
  return db.post.create({ data: { ...input, slug, authorId, publishedAt: new Date() } });
}

export function deletePost(id: string) {
  return db.post.delete({ where: { id } });
}
