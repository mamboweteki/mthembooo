import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicesLedger from "@/components/ServicesLedger";
import { Arrow, LineLink, PageBar, SectionIndex } from "@/components/Primitives";
import { PROCESS, SERVICES } from "@/data/site";

export const metadata = {
  title: "Services",
  description:
    "Residential and commercial construction, civil infrastructure, earthmoving, MEP, renovations, project management and engineering consultation by Mthembo.",
};

const ENGAGEMENT = [
  {
    code: "MODEL A",
    title: "Design & Build",
    copy: "One contract from concept to handover. We coordinate architects, engineers and site delivery so the design stays buildable and the budget stays intact.",
    best: "Private homes, residential clusters, spec buildings",
  },
  {
    code: "MODEL B",
    title: "Construction Only",
    copy: "We build to your consultant's drawings and specification, bringing our plant, site management and reporting discipline to an established design.",
    best: "Commercial, institutional and industrial works",
  },
  {
    code: "MODEL C",
    title: "Engineering Consultancy",
    copy: "Structural, civil and geotechnical assessment, feasibility and cost advice before you commit capital to a site.",
    best: "Feasibility, structural design, due diligence",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="Services" sheet="02" note="Scope of Works" />
      </div>

      {/* Bespoke opening — specification manual cover with discipline index rail */}
      <section className="bg-[#EAE7DE] pt-14 md:pt-20 pb-20 md:pb-28">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 flex flex-col">
              <Reveal>
                <div className="mono-label text-[#AF8C4A] mb-8 flex items-center gap-3">
                  <span className="crosshair" />
                  SPECIFICATION MANUAL / 02
                </div>
                <h1 className="display-xl">
                  What we <span className="editorial-accent text-[#123528]">undertake.</span>
                </h1>
                <p className="body-copy text-[#141714]/75 max-w-[520px] mt-9">
                  Eight connected disciplines, delivered under one contract and one site standard.
                  From ground investigation to final handover, each scope is specified before a
                  single machine moves.
                </p>
              </Reveal>

              <Reveal delay={120} className="mt-12 md:mt-14 border-t border-[#141714]/30">
                <div className="mono-fine text-[#141714]/45 py-3 border-b border-[#141714]/16">
                  CONTENTS / 08 SPECIFICATIONS
                </div>
                <div className="grid sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <a
                      key={s.num}
                      href={`#spec-${s.num}`}
                      className="flex items-baseline gap-4 py-3 border-b border-[#141714]/14 hover:text-[#123528] transition-colors group"
                    >
                      <span className="mono-fine text-[#AF8C4A]">{s.num}</span>
                      <span className="text-[14px] font-bold tracking-[-0.02em] uppercase">
                        {s.title}
                      </span>
                      <Arrow size={11} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={160} className="lg:col-span-5">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/5] lg:flex-1 min-h-[360px] overflow-hidden bg-[#dedad0] relative">
                  <img
                    src="/media/blueprint-detail.jpg"
                    alt="Architectural drawing detail"
                    className="w-full h-full object-cover photo-muted"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-[#123528] text-[#FAF9F5] p-5">
                    <div className="mono-fine text-[#C9AB74] mb-2">ISSUED FOR CONSTRUCTION</div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[20px] font-bold tracking-[-0.03em] uppercase">
                        08 Disciplines
                      </span>
                      <span className="mono-fine text-[rgba(250,249,245,0.55)]">REV 2026</span>
                    </div>
                  </div>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scope ledger */}
      <section id="spec-01" className="bg-[#F4F2EC] paper-grain py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="01"
            title="Specification / Scope of Works"
            note="Select a discipline to expand"
            className="mb-12 md:mb-16"
          />
          <ServicesLedger />
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex num="02" title="How We Engage" note="Contract models" className="mb-14 md:mb-20" />
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            {ENGAGEMENT.map((e, i) => (
              <Reveal key={e.code} delay={i * 90} className="border-t border-[#141714]/30 pt-6">
                <div className="mono-label text-[#AF8C4A] mb-8">{e.code}</div>
                <h3 className="text-[28px] font-extrabold tracking-[-0.04em] uppercase leading-none mb-5">
                  {e.title}
                </h3>
                <p className="body-copy text-[#141714]/70">{e.copy}</p>
                <div className="mono-fine text-[#141714]/50 mt-8 pt-4 border-t border-[#141714]/16">
                  SUITED TO: {e.best}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery phases — dark horizontal strip */}
      <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <SectionIndex num="03" title="Delivery Sequence" note="Five checkpoints" dark className="mb-14" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-[rgba(250,249,245,0.22)]">
            {PROCESS.map((p, i) => (
              <Reveal
                key={p.phase}
                delay={i * 70}
                className="py-7 sm:pr-6 border-b lg:border-b-0 sm:border-r border-[rgba(250,249,245,0.16)] last:border-r-0"
              >
                <div className="mono-label text-[#C9AB74] mb-5">{p.phase}</div>
                <div className="text-[21px] font-extrabold uppercase tracking-[-0.03em] mb-3">
                  {p.title}
                </div>
                <p className="text-[13px] leading-relaxed text-[rgba(250,249,245,0.62)]">{p.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#141714] text-[#FAF9F5] py-20 md:py-28">
        <div className="shell grid md:grid-cols-12 gap-8 items-end">
          <h2 className="md:col-span-8 display-lg">
            Tell us what needs <span className="editorial-accent text-[#C9AB74]">building</span>.
          </h2>
          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-5">
            <Link href="/contact" className="solid-btn solid-btn-light">
              Request a Scope Review <Arrow size={12} />
            </Link>
            <LineLink href="/projects" light>
              See completed work
            </LineLink>
          </div>
        </div>
      </section>
    </main>
  );
}
