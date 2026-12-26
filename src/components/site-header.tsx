import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { MainNav } from "./main-nav";

export function Logo() {
  return (
    <Link href="/" className="shrink-0">
      <Image src="/images/logo.png" alt="Cœur Espoir, accueil" width={187} height={36} priority />
    </Link>
  );
}

export async function SiteHeader() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-20 bg-ink shadow-md">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-5 py-4"
      >
        <Logo />
        <MainNav signedIn={user !== null} />
      </nav>
    </header>
  );
}
