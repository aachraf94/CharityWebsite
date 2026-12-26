"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "./icons";

const links = [
  ["/a-propos", "À propos"],
  ["/evenements", "Événements"],
  ["/besoins", "Nos besoins"],
  ["/blog", "Blog"],
  ["/impact", "Impact"],
  ["/#contact", "Contact"],
] as const;

const pill = "rounded-xl px-5 py-2.5 font-semibold transition";

export function MainNav({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
        className="rounded-xl bg-accent p-2.5 text-white lg:hidden"
      >
        <MenuIcon />
      </button>
      <div
        id="main-menu"
        className={`${open ? "flex" : "hidden"} w-full flex-col items-center gap-5 pt-5 lg:flex lg:w-auto lg:grow lg:flex-row lg:pt-0`}
      >
        <div className="flex flex-col items-center gap-5 lg:mx-auto lg:flex-row lg:gap-8">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              className="text-sand underline-offset-8 hover:text-white aria-[current]:underline"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex gap-3">
          <Link
            href={signedIn ? "/espace" : "/connexion"}
            onClick={close}
            className={`${pill} bg-white text-ink hover:bg-sand`}
          >
            {signedIn ? "Mon espace" : "Connexion"}
          </Link>
          <Link
            href={signedIn ? "/don" : "/inscription"}
            onClick={close}
            className={`${pill} bg-white text-ink hover:bg-sand`}
          >
            {signedIn ? "Faire un don" : "Rejoignez-nous"}
          </Link>
        </div>
      </div>
    </>
  );
}
