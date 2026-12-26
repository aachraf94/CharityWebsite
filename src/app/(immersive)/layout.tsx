import { Logo } from "@/components/site-header";

export default function ImmersiveLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <header className="absolute inset-x-0 top-0 z-10 p-6">
        <Logo />
      </header>
      {children}
    </div>
  );
}
