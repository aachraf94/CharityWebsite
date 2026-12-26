import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth-forms";
import { Immersive } from "@/components/immersive";

export const metadata: Metadata = { title: "Rejoignez-nous" };

export default function SignUpPage() {
  return (
    <Immersive
      image="bg-hands"
      title="Rejoignez-nous"
      intro="Votre demande est examinée par l'équipe avant l'activation du compte."
    >
      <SignUpForm />
    </Immersive>
  );
}
