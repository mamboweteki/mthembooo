import Reveal from "@/components/Reveal";
import { SectionIndex, DimensionRule } from "@/components/Primitives";
import { SERVICES } from "@/data/site";
import Link from "next/link";

const service = SERVICES.find((s) => s.title === "Brickwork & Plastering");

export default function BrickworkPage() {
  if (!service) return null;

  return (
    <main className="bg-[#141714] text-[#FAF9F5]">
      <section className="relative overflow-hidden pt-[130px] md:pt-[160px]">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(250,249,245,0.18)] pb-4">
            <span className="mono-label text-[#C9AB74]">Service Specification</span>
            <span className="mono-fine text-[rgba(250,249,245,0.45)]">SHEET 09</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end py-14 md:py-20">
            <Reveal className="lg:col-span-8">
              <h1 className="display-xl">
                Brickwork <span className="editorial-accent text-[#C9AB74]">&amp; Plastering</span>
              </h1>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-4">
              <p className="body-copy text-[rgba(250,249,245,0.68)]">
                Quality bricklaying and plastering work for structural walls, partitions and decorative finishes.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 border-t border-[rgba(250,249,245,0.18)]">
        <div className="shell">
          <SectionIndex
            num="01"
            title="Service Specification"
            note={service.discipline}
            dark
            className="mb-14 md:mb-20"
          />

          <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-7">
              <h2 className="text-[28px] font-extrabold uppercase tracking-[-0.04em] mb-8">
                {service.title}
              </h2>
              <p className="body-copy text-[rgba(250,249,245,0.76)] mb-8">
                {service.description}
              </p>

              <div className="mt-10">
                <DimensionRule label="SCOPE OF WORKS" dark />
                <div className="mt-6 space-y-4">
                  {service.details.map((detail, i) => (
                    <div
                      key={i}
                      className="flex gap-5 py-4 border-t border-[rgba(250,249,245,0.16)]"
                    >
                      <span className="mono-fine text-[#C9AB74] pt-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[14px] text-[rgba(250,249,245,0.68)]">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 p-6 border border-[rgba(250,249,245,0.18)] bg-[rgba(250,249,245,0.05)]">
                <div className="mono-label text-[#C9AB74] mb-3">DELIVERABLES</div>
                <p className="text-[14px] text-[rgba(250,249,245,0.68)]">{service.deliverables}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mono-label text-[#C9AB74] mb-5">RELATED SERVICES</div>
              <div className="space-y-3">
                {SERVICES.filter((s) => s.title !== service.title).slice(0, 4).map((s) => (
                  <Link
                    key={s.num}
                    href={`/services/${s.title.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                    className="block p-4 border border-[rgba(250,249,245,0.18)] hover:border-[#C9AB74] transition-colors group"
                  >
                    <div className="mono-fine text-[#C9AB74] mb-2">{s.num}</div>
                    <div className="text-[15px] font-bold group-hover:text-[#C9AB74] transition-colors">
                      {s.title}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href="/contact"
                  className="solid-btn solid-btn-light w-full text-center"
                >
                  Enquire About This Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
