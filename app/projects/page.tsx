import Link from "next/link";
import ProjectsIndex from "@/components/ProjectsIndex";
import Reveal from "@/components/Reveal";
import { Arrow, LineLink, PageBar } from "@/components/Primitives";
import { PROJECTS } from "@/data/site";

export const metadata = {
  title: "Projects",
  description:
    "Selected residential, commercial, industrial, institutional and hospitality projects delivered by Mthembo Engineers & Projects in Zimbabwe and South Africa.",
};

const PLATE_STRAY = PROJECTS.slice(1, 4);

export default function ProjectsPage() {
  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="Projects" sheet="03" note="Portfolio / 12 Works" />
      </div>

      {/* Bespoke opening — contact sheet: dark index panel + staggered plate mosaic */}
      <section className="bg-[#123528] text-[#FAF9F5]">
        <div className="shell grid lg:grid-cols-12 gap-10 lg:gap-14 py-14 md:py-20 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal>
              <div className="mono-label text-[#C9AB74] mb-8 flex items-center gap-3">
                <span className="crosshair" />
                PORTFOLIO / PLATES 001 — 012
              </div>
              <h1 className="display-xl">
                Built work,
                <br />
                <span className="editorial-accent text-[#C9AB74]">on record.</span>
              </h1>
              <p className="body-copy text-[rgba(250,249,245,0.72)] max-w-[430px] mt-9">
                Twelve completed residential, commercial, industrial and institutional works across
                Zimbabwe and South Africa. Open any plate for its full specification and scope.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-12 lg:mt-16">
              <div className="grid grid-cols-3 border-t border-[rgba(250,249,245,0.22)] pt-6">
                {[
                  { n: "12", l: "Plates" },
                  { n: "05", l: "Sectors" },
                  { n: "ZW/ZA", l: "Territory" },
                ].map((s) => (
                  <div key={s.l} className="pr-4">
                    <div className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-[-0.05em] leading-none text-[#C9AB74]">
                      {s.n}
                    </div>
                    <div className="mono-fine text-[rgba(250,249,245,0.48)] mt-2">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 md:gap-4 h-full">
              <div className="col-span-2 aspect-[16/9] md:aspect-[16/8] overflow-hidden bg-[#0d241b] relative">
                <img
                  src={PROJECTS[0].image}
                  alt={PROJECTS[0].title}
                  className="w-full h-full object-cover photo-archival"
                />
                <span className="absolute bottom-3 left-3 mono-fine bg-[#F4F2EC] text-[#141714] px-3 py-1.5">
                  PLATE {PROJECTS[0].ref} / {PROJECTS[0].title.toUpperCase()}
                </span>
              </div>
              {PLATE_STRAY.map((p) => (
                <div key={p.ref} className="aspect-[4/3] overflow-hidden bg-[#0d241b] relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover photo-archival"
                  />
                  <span className="absolute bottom-3 left-3 mono-fine bg-[#F4F2EC] text-[#141714] px-2.5 py-1">
                    {p.ref}
                  </span>
                </div>
              ))}
              <div className="aspect-[4/3] bg-[#0d241b] border border-[rgba(250,249,245,0.2)] p-5 flex flex-col justify-between">
                <span className="mono-fine text-[#C9AB74]">CONTACT SHEET</span>
                <span className="font-editorial italic text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.1] text-[rgba(250,249,245,0.88)]">
                  Eight more plates in the index below.
                </span>
                <span className="mono-fine text-[rgba(250,249,245,0.45)]">SELECT TO INSPECT ↓</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectsIndex />

      <section className="bg-[#141714] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <div className="mono-label text-[#C9AB74] mb-5">COMMISSION / NEW WORK</div>
            <h2 className="display-lg">
              Your project could be <span className="editorial-accent text-[#C9AB74]">plate 013</span>.
            </h2>
          </div>
          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-5">
            <Link href="/contact" className="solid-btn solid-btn-light">
              Discuss Your Build <Arrow size={12} />
            </Link>
            <LineLink href="/plans" light>
              Or start with a house plan
            </LineLink>
          </div>
        </div>
      </section>
    </main>
  );
}
