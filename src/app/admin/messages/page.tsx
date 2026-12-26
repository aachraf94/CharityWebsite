import { closeMessageAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Empty, PageTitle } from "@/components/ui";
import { listOpenMessages } from "@/features/messages/service";
import { formatDate } from "@/lib/format";
import { requireRole } from "@/lib/session";

export default async function AdminMessagesPage() {
  await requireRole("ADMIN");
  const messages = await listOpenMessages();
  return (
    <>
      <PageTitle intro="Messages reçus par le formulaire de contact.">Messages</PageTitle>
      {messages.length === 0 && <Empty>Aucun message à traiter.</Empty>}
      <div className="space-y-4">
        {messages.map((message) => (
          <Card key={message.id} className="space-y-3">
            <p className="font-semibold">
              {message.name} · {message.email} · {formatDate(message.createdAt)}
            </p>
            <p className="whitespace-pre-line">{message.message}</p>
            <ActionForm action={closeMessageAction} submitLabel="Marquer comme traité" secondary>
              <input type="hidden" name="id" value={message.id} />
            </ActionForm>
          </Card>
        ))}
      </div>
    </>
  );
}
