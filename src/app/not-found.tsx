import Image from "next/image";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Image src="/images/hero.webp" alt="" width={260} height={249} />
      <h1 className="text-4xl font-bold">Page introuvable</h1>
      <p>Cette page n&apos;existe pas ou n&apos;est plus disponible.</p>
      <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
    </main>
  );
}
