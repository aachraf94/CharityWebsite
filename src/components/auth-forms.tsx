"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { buttonClass, Field, secondaryButtonClass, TextArea } from "./ui";

// These forms call the auth API directly so that its built-in rate limit applies.
function useAuthForm(submit: (data: Record<string, string>) => Promise<{ error: unknown }>, failure: string) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setPending(true);
    setError("");
    const result = await submit(data).catch((error: unknown) => ({ error }));
    setPending(false);
    if (result.error) return setError(failure);
    router.push("/espace");
    router.refresh();
  }
  return { onSubmit, error, pending };
}

function Status({ error }: { error: string }) {
  return (
    <p role="alert" className="rounded-lg bg-red-50 text-sm text-red-900 not-empty:p-3">
      {error}
    </p>
  );
}

export function SignInForm() {
  const { onSubmit, error, pending } = useAuthForm(
    ({ email, password }) => authClient.signIn.email({ email, password }),
    "Connexion impossible. Vérifiez vos identifiants ou réessayez plus tard.",
  );
  return (
    <form method="post" onSubmit={onSubmit} className="space-y-4">
      <Field label="E-mail" name="email" type="email" autoComplete="email" required />
      <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" required />
      <button className={`${buttonClass} w-full`} disabled={pending}>
        Se connecter
      </button>
      <Status error={error} />
    </form>
  );
}

export function SignUpForm() {
  const { onSubmit, error, pending } = useAuthForm(
    ({ name, email, password, phone, motivation }) =>
      authClient.signUp.email({ name, email, password, phone, motivation }),
    "Inscription impossible. Vérifiez le formulaire ou essayez de vous connecter.",
  );
  return (
    <form method="post" onSubmit={onSubmit} className="space-y-4">
      <Field label="Nom complet" name="name" autoComplete="name" required maxLength={100} />
      <Field label="E-mail" name="email" type="email" autoComplete="email" required />
      <Field label="Téléphone (facultatif)" name="phone" type="tel" autoComplete="tel" maxLength={20} />
      <Field
        label="Mot de passe (10 caractères minimum)"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={10}
        required
      />
      <TextArea label="Votre motivation" name="motivation" required maxLength={500} />
      <button className={`${buttonClass} w-full`} disabled={pending}>
        Envoyer ma demande
      </button>
      <Status error={error} />
    </form>
  );
}

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className={secondaryButtonClass}
      onClick={async () => {
        await authClient.signOut();
        router.push("/");
        router.refresh();
      }}
    >
      Se déconnecter
    </button>
  );
}
