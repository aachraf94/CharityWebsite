import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/components/auth-forms";
import { Immersive } from "@/components/immersive";

export const metadata: Metadata = { title: "Connexion" };

export default function SignInPage() {
  return (
    <Immersive image="bg-volunteers" title="Se connecter">
      <SignInForm />
      <p className="mt-6 text-center">
        Vous n&apos;êtes pas encore membre ?{" "}
        <Link href="/inscription" className="font-semibold text-sand underline">
          Rejoignez-nous
        </Link>
      </p>
    </Immersive>
  );
}
