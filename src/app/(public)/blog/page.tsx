import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { Container, Empty, PageTitle } from "@/components/ui";
import { listPublishedPosts } from "@/features/posts/service";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await listPublishedPosts();
  return (
    <Container>
      <PageTitle intro="Les nouvelles de l'association et de ses bénévoles.">Notre blog</PageTitle>
      {posts.length === 0 && <Empty>Aucun article pour le moment.</Empty>}
      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li
            key={post.id}
            className="relative overflow-hidden rounded-3xl bg-cream shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-52">
              <Photo name={post.image} sizes="(min-width: 768px) 400px, 100vw" />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold text-brand">
                {[post.publishedAt && formatDate(post.publishedAt), post.author?.name].filter(Boolean).join(" · ")}
              </p>
              <h2 className="mt-2 text-xl font-bold">
                <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-3">{post.content}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
