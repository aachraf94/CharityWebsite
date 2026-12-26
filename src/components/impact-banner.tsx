import Image from "next/image";
import { getImpact } from "@/features/impact/service";
import { formatMoney } from "@/lib/format";

export async function ImpactBanner() {
  const impact = await getImpact();
  const figures: [string, string | number][] = [
    ["collectés", formatMoney(impact.moneyRaised)],
    ["dons confirmés", impact.donations],
    ["besoins couverts", impact.needsFulfilled],
    ["membres et bénévoles", impact.volunteers],
    ["inscriptions aux événements", impact.participants],
  ];
  return (
    <section className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-center text-white">
      <Image src="/images/banner.webp" alt="" fill sizes="1150px" className="object-cover opacity-60" />
      <div className="relative">
        <h2 className="mb-8 text-2xl font-bold text-sand md:text-3xl">Cœur Espoir en chiffres</h2>
        <dl className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {figures.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="font-semibold">{label}</dt>
              <dd className="text-3xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
