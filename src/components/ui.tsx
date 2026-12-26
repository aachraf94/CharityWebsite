import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const button =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition disabled:opacity-60";
export const buttonClass = `${button} bg-ink text-sand hover:-translate-y-0.5 hover:bg-ink-dark`;
export const secondaryButtonClass = `${button} border-2 border-ink bg-white text-ink hover:bg-sand`;
export const accentButtonClass = `${button} bg-accent text-white shadow-lg hover:-translate-y-0.5 hover:bg-accent-dark`;
const controlClass = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

export function PageTitle({ children, intro }: { children: ReactNode; intro?: string }) {
  return (
    <header className="mb-10">
      <h1 className="text-4xl font-bold md:text-5xl">{children}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg text-slate-600">{intro}</p>}
    </header>
  );
}

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-5 py-14">{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-6 shadow-lg ${className}`}>{children}</div>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600">{children}</p>;
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-sand px-3 py-1 text-sm font-medium text-ink">{children}</span>;
}

export function Field({ label, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <input className={controlClass} {...props} />
    </label>
  );
}

export function TextArea({ label, ...props }: { label: string } & ComponentProps<"textarea">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <textarea className={controlClass} rows={4} {...props} />
    </label>
  );
}

export function Select({
  label,
  options,
  ...props
}: { label: string; options: [string, string][] } & ComponentProps<"select">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <select className={controlClass} {...props}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between gap-2 text-sm">
        <span>{label}</span>
        <span className="font-medium">{percent} %</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-3 overflow-hidden rounded-full bg-sand"
      >
        <div className="h-full rounded-full bg-ink" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

const variants = { primary: buttonClass, secondary: secondaryButtonClass, accent: accentButtonClass };

export function ButtonLink({
  variant = "primary",
  ...props
}: { variant?: keyof typeof variants } & ComponentProps<typeof Link>) {
  return <Link className={variants[variant]} {...props} />;
}
