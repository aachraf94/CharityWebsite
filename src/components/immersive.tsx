import Image from "next/image";
import type { ReactNode } from "react";

type Props = { image: string; title: string; intro?: string; children: ReactNode };

/** Full-screen photo with a translucent panel, as on the original sign-in and donation screens. */
export function Immersive({ image, title, intro, children }: Props) {
  return (
    <main className="relative flex grow items-center justify-center px-4 py-28">
      <Image src={`/images/${image}.webp`} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="glass relative w-full max-w-xl rounded-2xl bg-ink/65 p-6 text-white shadow-2xl ring-1 ring-sand/30 backdrop-blur-sm md:p-10">
        <h1 className="mb-6 text-center text-4xl font-semibold text-sand">{title}</h1>
        {intro && <p className="mb-8 text-center">{intro}</p>}
        {children}
      </div>
    </main>
  );
}
