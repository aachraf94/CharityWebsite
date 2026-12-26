"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Gestion" className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className="shrink-0 rounded-lg px-4 py-1.5 font-semibold hover:bg-white/10 aria-[current]:bg-white aria-[current]:text-ink"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
