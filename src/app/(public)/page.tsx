import Image from "next/image";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Image src="/images/hero.webp" alt="" width={420} height={402} priority />
      <h1 className="text-4xl font-bold">Un cœur qui bat pour l&apos;espoir.</h1>
    </main>
  );
}
