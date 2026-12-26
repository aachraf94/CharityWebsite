import Link from "next/link";

const columns = [
  [
    ["/connexion", "Se connecter"],
    ["/inscription", "Rejoignez-nous"],
    ["/don", "Faire un don"],
  ],
  [
    ["/a-propos", "À propos de nous"],
    ["/evenements", "Événements"],
    ["/besoins", "Nos besoins"],
  ],
  [
    ["/blog", "Blog"],
    ["/impact", "Notre impact"],
    ["/aide", "Besoin d'aide ?"],
  ],
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-sand">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <p className="text-2xl leading-snug font-bold">
          Un cœur qui bat
          <br />
          pour l&apos;espoir.
        </p>
        {columns.map((links) => (
          <ul key={links[0][0]} className="space-y-3 font-semibold">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-accent-dark">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="px-5 pb-6 text-center text-sm">
        Projet étudiant : la Fondation Cœur Espoir est fictive et aucun paiement n&apos;est encaissé.
      </p>
    </footer>
  );
}
