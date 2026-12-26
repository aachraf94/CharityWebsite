import type { Metadata } from "next";
import Image from "next/image";
import { ImpactBanner } from "@/components/impact-banner";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = { title: "À propos" };

const values = [
  "Solidarité",
  "Générosité",
  "Compassion",
  "Engagement",
  "Responsabilité",
  "Égalité",
  "Justice",
  "Dévouement",
  "Intégrité",
  "Inclusivité",
];

export default function AboutPage() {
  return (
    <Container>
      <div className="space-y-20">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold md:text-5xl">Fondation Cœur Espoir</h1>
            <p className="mt-4 text-2xl text-brand">Un cœur qui bat pour l&apos;espoir.</p>
            <p className="mt-8 text-lg leading-relaxed">
              Nous sommes une association caritative dont la mission est d&apos;aider les personnes les plus vulnérables
              de la société, en leur fournissant un soutien concret.
            </p>
          </div>
          <Image
            src="/images/team.webp"
            alt="Des bénévoles trient des denrées"
            width={563}
            height={376}
            priority
            className="w-full rounded-3xl shadow-xl"
          />
        </section>
        <section className="grid items-center gap-10 md:grid-cols-2">
          <Image
            src="/images/jar.webp"
            alt="Un bocal de pièces avec l'étiquette « Charity »"
            width={600}
            height={400}
            className="w-full rounded-3xl shadow-xl max-md:order-2"
          />
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              Nous avons créé la Fondation Cœur Espoir pour répondre à un besoin de solidarité et de générosité envers
              les personnes les plus démunies, et les aider à surmonter les obstacles qui les empêchent de réaliser leur
              potentiel.
            </p>
            <p>
              Notre organisation repose sur des bénévoles dévoués. Nous espérons que vous serez inspiré par notre
              travail et que vous nous rejoindrez.
            </p>
            <ButtonLink variant="accent" href="/inscription">
              Rejoignez-nous
            </ButtonLink>
          </div>
        </section>
        <ImpactBanner />
        <section>
          <h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">Nos valeurs</h2>
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-5">
            {values.map((value) => (
              <li
                key={value}
                className="flex size-36 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold transition first:bg-sand hover:scale-110 hover:bg-sand"
              >
                {value}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
