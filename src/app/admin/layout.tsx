import { AdminNav } from "@/components/admin-nav";
import { SignOutButton } from "@/components/auth-forms";
import { Avatar } from "@/components/avatar";
import { Logo } from "@/components/site-header";
import { requireRole } from "@/lib/session";

const links = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/besoins", label: "Besoins" },
  { href: "/admin/evenements", label: "Événements" },
  { href: "/admin/stock", label: "Stock" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/dons", label: "Dons", adminOnly: true },
  { href: "/admin/membres", label: "Membres", adminOnly: true },
  { href: "/admin/messages", label: "Messages", adminOnly: true },
];

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await requireRole("ADMIN", "MEMBER");
  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="flex flex-col gap-4 bg-ink p-6 text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <Logo />
        <div className="flex items-center gap-3 lg:flex-col lg:text-center">
          <Avatar name={user.name} large />
          <div className="min-w-0">
            <p className="text-xl font-semibold">{user.name}</p>
            <p className="truncate text-sm text-slate-300">{user.email}</p>
          </div>
        </div>
        <AdminNav links={links.filter((link) => !link.adminOnly || user.role === "ADMIN")} />
        <div className="lg:mt-auto">
          <SignOutButton />
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
