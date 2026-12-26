import type { Metadata } from "next";
import { SignOutButton } from "@/components/auth-forms";
import { Avatar } from "@/components/avatar";
import { ButtonLink, Container } from "@/components/ui";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Mon espace" };

const statusText = {
  PENDING: "Votre demande est en cours d'examen par l'équipe.",
  APPROVED: "Votre compte est actif. Merci pour votre engagement !",
  REJECTED: "Votre demande n'a pas été retenue.",
} as const;

export default async function AccountPage() {
  const user = await requireUser();
  const canManage = user.status === "APPROVED" && user.role !== "VOLUNTEER";
  return (
    <Container>
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-3xl bg-cream p-10 text-center shadow-xl">
        <Avatar name={user.name} large />
        <div>
          <h1 className="text-3xl font-bold">Bonjour {user.name}</h1>
          <p className="mt-1 text-brand">{user.email}</p>
        </div>
        <p className="text-lg">{statusText[user.status]}</p>
        <div className="flex flex-wrap justify-center gap-4">
          {canManage && <ButtonLink href="/admin">Gérer l&apos;association</ButtonLink>}
          <SignOutButton />
        </div>
      </div>
    </Container>
  );
}
