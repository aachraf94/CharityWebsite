import type { Metadata } from "next";
import { PhotoRow } from "@/components/photo-row";
import { ButtonLink, Container, PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Aide" };

const guides = [
  {
    image: "donation-box",
    title: "Comment faire un don ?",
    text: "Choisissez un don d'argent ou un besoin, puis laissez vos coordonnées. Aucun paiement n'est demandé en ligne : l'association vous contacte et confirme le don à la réception.",
    href: "/don",
    label: "Faire un don",
  },
  {
    image: "collection",
    title: "Comment nous rejoindre ?",
    text: "Créez un compte et dites-nous ce qui vous motive. L'équipe examine votre demande, et vous suivez sa réponse dans votre espace.",
    href: "/inscription",
    label: "Rejoignez-nous",
  },
  {
    image: "volunteers",
    title: "Comment participer à un événement ?",
    text: "Ouvrez un événement et remplissez le formulaire d'inscription. Vous n'avez pas besoin de compte.",
    href: "/evenements",
    label: "Voir les événements",
  },
  {
    image: "giving",
    title: "Vous connaissez une personne dans le besoin ?",
    text: "Écrivez-nous avec le formulaire de contact. Votre message n'est lu que par les administrateurs.",
    href: "/#contact",
    label: "Nous écrire",
  },
];

export default function HelpPage() {
  return (
    <Container>
      <PageTitle intro="Tout ce que vous pouvez faire sur le site, en quelques lignes.">Besoin d&apos;aide ?</PageTitle>
      <ul className="space-y-16">
        {guides.map((guide) => (
          <PhotoRow key={guide.href} image={guide.image} title={guide.title}>
            <p className="text-lg">{guide.text}</p>
            <ButtonLink href={guide.href}>{guide.label}</ButtonLink>
          </PhotoRow>
        ))}
      </ul>
    </Container>
  );
}
