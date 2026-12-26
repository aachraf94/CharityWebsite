import Image from "next/image";
import { sendMessageAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ButtonLink, Field, TextArea } from "@/components/ui";
import { listUpcomingEvents } from "@/features/events/service";
import { listNeeds } from "@/features/needs/service";
import { listPublishedPosts } from "@/features/posts/service";
import { formatDate } from "@/lib/format";

export default async function HomePage() {
  const [needs, events, posts] = await Promise.all([listNeeds(), listUpcomingEvents(6), listPublishedPosts(6)]);
  return (
    <>
      <section className="grid items-center gap-6 overflow-hidden py-10 lg:grid-cols-[2fr_3fr]">
        <div className="px-5 lg:pl-16 2xl:pl-32">
          <h1 className="text-5xl leading-tight font-bold md:text-6xl md:leading-[1.35] xl:text-7xl xl:leading-[1.35]">
            Un cœur qui
            <br />
            bat pour
            <br />
            l&apos;espoir.
          </h1>
          <p className="mt-6 mb-10 max-w-md text-lg">
            Donnez, participez à nos événements ou rejoignez l&apos;équipe : chaque geste compte.
          </p>
          <ButtonLink variant="accent" href="/don">
            Faire un don
          </ButtonLink>
        </div>
        <Image
          src="/images/hero.webp"
          alt="Une main tend un cœur rouge à une autre main, dans un cœur dessiné d'un trait"
          width={897}
          height={859}
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="float ml-auto h-auto w-full max-w-3xl"
        />
      </section>

      <section className="grid items-center gap-10 lg:grid-cols-2">
        <Image
          src="/images/about.webp"
          alt="Un homme souriant, une couverture sur les épaules, reçoit une boisson"
          width={698}
          height={964}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-[28rem] w-full object-cover object-top lg:h-[44rem]"
        />
        <div className="max-w-2xl px-5 pb-10 lg:px-10">
          <h2 className="mb-8 text-4xl font-bold md:text-5xl">À propos de nous</h2>
          <p className="mb-10 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            Nous sommes une association caritative dont la mission est d&apos;aider les personnes{" "}
            <strong>les plus vulnérables</strong> de la société. Notre objectif est de <strong>contribuer</strong> à un
            monde plus juste et plus équitable, en soutenant les personnes qui en ont le plus besoin.
          </p>
          <ButtonLink href="/a-propos">Voir plus</ButtonLink>
        </div>
      </section>

      <PhotoCarousel
        title="Nos événements"
        moreHref="/evenements"
        items={events.map((event) => ({
          ...event,
          href: `/evenements/${event.id}`,
          text: event.description,
          detail: (
            <p className="text-sm font-semibold">
              {formatDate(event.startsAt)} · {event.location}
            </p>
          ),
        }))}
      />
      <PhotoCarousel
        title="Nos besoins"
        moreHref="/besoins"
        items={needs.slice(0, 6).map((need) => ({
          ...need,
          href: `/don/nature?besoin=${need.id}`,
          text: need.description,
          detail: (
            <p className="text-sm font-semibold">
              {need.receivedQuantity} / {need.targetQuantity} {need.unit}
            </p>
          ),
        }))}
      />
      <PhotoCarousel
        title="Notre blog"
        moreHref="/blog"
        items={posts.map((post) => ({ ...post, href: `/blog/${post.slug}`, text: post.content }))}
      />

      <section id="contact" className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">Contactez-nous</h2>
        <div className="grid overflow-hidden rounded-3xl border-4 border-dashed border-ink/60 bg-cream md:grid-cols-2">
          <div className="p-6 md:p-10">
            <ActionForm action={sendMessageAction} submitLabel="Envoyer">
              <Field label="Nom" name="name" autoComplete="name" required maxLength={100} />
              <Field label="E-mail" name="email" type="email" autoComplete="email" required />
              <TextArea label="Votre message" name="message" rows={5} required maxLength={2000} />
            </ActionForm>
          </div>
          <div className="relative min-h-64">
            <Image
              src="/images/photos/giving.webp"
              alt=""
              fill
              sizes="(min-width: 768px) 570px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
