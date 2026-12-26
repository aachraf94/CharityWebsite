import type { ReactNode } from "react";
import { Photo } from "./photo";

/** One entry of a list page: the photo alternates between left and right. */
export function PhotoRow({ image, title, children }: { image: string; title: string; children: ReactNode }) {
  return (
    <li className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className="relative h-72 overflow-hidden rounded-3xl border-8 border-white shadow-xl group-even:md:order-2 md:h-96">
        <Photo name={image} sizes="(min-width: 768px) 550px, 100vw" />
      </div>
      <div className="space-y-5">
        <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
        {children}
      </div>
    </li>
  );
}
