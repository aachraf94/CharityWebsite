import { deletePostAction, publishPostAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Field, PageTitle, Select, TextArea } from "@/components/ui";
import { listPublishedPosts } from "@/features/posts/service";
import { photos } from "@/lib/images";
import { requireRole } from "@/lib/session";

export default async function AdminPostsPage() {
  const user = await requireRole("ADMIN", "MEMBER");
  const posts = await listPublishedPosts();
  return (
    <>
      <PageTitle>Articles</PageTitle>
      <Card className="mb-8">
        <h2 className="mb-4 text-xl font-semibold">Nouvel article</h2>
        <ActionForm action={publishPostAction} submitLabel="Publier">
          <Field label="Titre" name="title" required maxLength={120} />
          <TextArea label="Contenu" name="content" rows={8} required maxLength={20000} />
          <Select label="Photo" name="image" options={Object.entries(photos)} />
        </ActionForm>
      </Card>
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-semibold">{post.title}</span>
            {user.role === "ADMIN" && (
              <ActionForm action={deletePostAction} submitLabel="Supprimer" secondary>
                <input type="hidden" name="id" value={post.id} />
              </ActionForm>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
