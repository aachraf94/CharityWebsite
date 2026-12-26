import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { Container, PageTitle } from "@/components/ui";
import { getPublishedPost } from "@/features/posts/service";
import { formatDate } from "@/lib/format";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedPost((await params).slug);
  if (!post?.publishedAt) notFound();
  const byline = [formatDate(post.publishedAt), post.author?.name].filter(Boolean).join(" · ");
  return (
    <Container>
      <article className="mx-auto max-w-3xl">
        <PageTitle intro={byline}>{post.title}</PageTitle>
        <div className="relative mb-10 h-72 overflow-hidden rounded-3xl shadow-xl md:h-96">
          <Photo name={post.image} sizes="(min-width: 768px) 768px, 100vw" />
        </div>
        <div className="text-lg leading-8 whitespace-pre-line">{post.content}</div>
      </article>
    </Container>
  );
}
