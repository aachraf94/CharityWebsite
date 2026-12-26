import { reviewMemberAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/action-form";
import { Badge, Card, PageTitle, Select } from "@/components/ui";
import { listMembers } from "@/features/auth/service";
import { requireRole } from "@/lib/session";

const statusLabels = { PENDING: "En attente", APPROVED: "Actif", REJECTED: "Refusé" } as const;

export default async function MembersPage() {
  const admin = await requireRole("ADMIN");
  const members = await listMembers();
  return (
    <>
      <PageTitle>Membres</PageTitle>
      <div className="space-y-4">
        {members.map((member) => (
          <Card key={member.id} className="grid gap-4 lg:grid-cols-2">
            <div>
              <p className="flex flex-wrap items-center gap-2 font-semibold">
                {member.name} <Badge>{statusLabels[member.status]}</Badge>
              </p>
              <p className="text-sm text-slate-600">{[member.email, member.phone].filter(Boolean).join(" · ")}</p>
              {member.motivation && <p className="mt-2">{member.motivation}</p>}
            </div>
            {member.id !== admin.id && (
              <ActionForm
                action={reviewMemberAction}
                submitLabel="Enregistrer"
                secondary
                className="flex flex-wrap items-end gap-3"
              >
                <input type="hidden" name="id" value={member.id} />
                {/* The keys make the form reset to the saved values, not to the ones of the first render. */}
                <Select
                  key={member.status}
                  label="Décision"
                  name="status"
                  defaultValue={member.status === "REJECTED" ? "REJECTED" : "APPROVED"}
                  options={[
                    ["APPROVED", "Accepter"],
                    ["REJECTED", "Refuser"],
                  ]}
                />
                <Select
                  key={member.role}
                  label="Rôle"
                  name="role"
                  defaultValue={member.role}
                  options={[
                    ["VOLUNTEER", "Bénévole"],
                    ["MEMBER", "Membre"],
                    ["ADMIN", "Administrateur"],
                  ]}
                />
              </ActionForm>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
