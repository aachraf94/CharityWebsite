import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "./photo";
import { ButtonLink } from "./ui";

type Item = { id: string; href: string; image: string; title: string; text: string; detail?: ReactNode };

/** The beige panel of photo cards from the original home page. */
export function PhotoCarousel({ title, moreHref, items }: { title: string; moreHref: string; items: Item[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mx-auto my-16 max-w-6xl bg-cream px-5 py-12 shadow-xl sm:rounded-3xl md:px-14">
      <h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">{title}</h2>
      <ul className="mx-auto flex w-fit max-w-full snap-x gap-6 overflow-x-auto pb-6">
        {items.map((item) => (
          <li
            key={item.id}
            className="relative flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white shadow-md md:w-80"
          >
            <div className="relative h-48">
              <Photo name={item.image} sizes="320px" />
            </div>
            <div className="flex grow flex-col items-center gap-3 p-6 text-center">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="line-clamp-4 grow">{item.text}</p>
              {item.detail}
              <ButtonLink href={item.href}>
                Voir plus<span className="sr-only"> : {item.title}</span>
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center">
        <Link href={moreHref} className="text-xl font-bold underline underline-offset-8 hover:text-accent">
          Voir tout
        </Link>
      </p>
    </section>
  );
}
