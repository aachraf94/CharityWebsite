export function Avatar({ name, large }: { name: string; large?: boolean }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-sand font-bold text-ink ${
        large ? "size-24 border-4 border-dashed border-ink/60 text-3xl" : "size-10 text-sm"
      }`}
    >
      {initials}
    </span>
  );
}
