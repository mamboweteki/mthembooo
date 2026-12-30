import Link from "next/link";
import Reveal from "@/components/Reveal";
import {
  Arrow,
  DimensionRule,
  LineLink,
  PageBar,
  SectionIndex,
} from "@/components/Primitives";
import { TEAM, TIMELINE, VALUES } from "@/data/site";

export const metadata = {
  title: "The Practice",
  description:
    "Founded in Harare in 2015, Mthembo Engineers & Projects delivers construction and civil engineering across Zimbabwe and South Africa.",
};

export default function AboutPage() {
  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="The Practice" sheet="01" note="Profile / Est. 2015" />
      </div>

      {/* Bespoke opening — paper, editorial split */}
      <section className="bg-[#F4F2EC] paper-grain pt-14 md:pt-20 pb-20 md:pb-28">
        <div className="shell grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-7">
            <div className="mono-label text-[#AF8C4A] mb-8 flex items-center gap-3">
              <span className="crosshair" />
              WHO WE ARE
            </div>
            <h1 className="display-xl">
              Engineered
              <br />
              with <span className="editorial-accent text-[#123528]">intent.</span>
            </h1>
            <p className="body-copy text-[#141714]/75 max-w-[520px] mt-10">
              Founded in Harare in 2015, Mthembo Civil Engineers &amp; Projects is a construction and civil
              engineering practice working across Zimbabwe and South Africa. We take on the whole
              job — from reading the ground to handing over the keys.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <Link href="/services" className="solid-btn">
                Our Scope of Works <Arrow size={12} />
              </Link>
              <LineLink href="/contact">Speak to the practice</LineLink>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <figure>
              <div className="aspect-[4/5] overflow-hidden bg-[#dedad0]">
                <img
                  src="/media/practice-plan.jpg"
                  alt="Engineering planning and site coordination"
                  className="w-full h-full object-cover photo-archival"
                />
              </div>
              <figcaption className="mono-fine text-[#141714]/55 flex justify-between pt-3 border-b border-[#141714]/16 pb-3">
                <span>FIG. 01 — PRACTICE RECORD</span>
                <span>HARARE / 2015—2026</span>
              </figcaption>
            </figure>
            <dl className="mt-5">
              <div className="spec-row"><dt>Approach</dt><dd>Engineering-led delivery</dd></div>
              <div className="spec-row"><dt>Plant</dt><dd>Owned &amp; maintained</dd></div>
              <div className="spec-row"><dt>Sectors</dt><dd>Residential / Commercial / Civil</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Statement */}
      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex num="01" title="The Standard" note="Practice note / ME-01" className="mb-12 md:mb-16" />
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2 className="display-lg">
                A practice built on <span className="editorial-accent text-[#123528]">accountability.</span>
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-7 grid md:grid-cols-2 gap-8 body-copy text-[#141714]/75 lg:pt-2">
              <p>
                We started with a simple conviction: African construction does not need grand
                promises, it needs engineers who show up, price the work honestly and stand behind
                what they build. That principle still sets the agenda on every site we mobilise.
              </p>
              <p>
                Our teams bring structural and civil engineering, architecture, project management
                and an owned plant fleet under one roof. That integration removes the gaps where
                programmes usually slip and where costs quietly grow.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chronology ledger */}
      <section className="bg-[#F4F2EC] paper-grain py-20 md:py-28">
        <div className="shell">
          <SectionIndex num="02" title="Chronology" note="2015 — 2026" className="mb-12 md:mb-16" />
          <div className="border-t border-[#141714]/30">
            {TIMELINE.map((item, i) => (
              <Reveal key={item.year} delay={i * 60}>
                <div className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-11 border-b border-[#141714]/18 items-baseline hover:bg-[#EAE7DE] transition-colors px-2 -mx-2">
                  <div className="md:col-span-3 flex items-baseline gap-4">
                    <span className="mono-fine text-[#AF8C4A]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold tracking-[-0.06em] leading-none text-[#123528]">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-[22px] md:text-[26px] font-bold tracking-[-0.035em] uppercase">
                      {item.title}
                    </h3>
                  </div>
                  <p className="md:col-span-5 body-copy text-[#141714]/68">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <SectionIndex
            num="03"
            title="Standards & Values"
            note="Non-negotiable / Site Practice"
            dark
            className="mb-12 md:mb-16"
          />
          <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-20">
            {VALUES.map((v, i) => (
              <Reveal key={v.num} delay={i * 80} className="border-t border-[rgba(250,249,245,0.22)] py-8 md:py-10">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <span className="mono-label text-[#C9AB74]">STANDARD {v.num}</span>
                  <span className="crosshair text-[rgba(250,249,245,0.35)]" />
                </div>
                <h3 className="display-md mb-4">{v.title}</h3>
                <p className="body-copy text-[rgba(250,249,245,0.7)] max-w-[440px]">{v.description}</p>
                <div className="mono-fine text-[#C9AB74] mt-6 pt-4 border-t border-[rgba(250,249,245,0.14)]">
                  APPLIED AS: {v.standard}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership teaser */}
      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex num="04" title="Leadership" note="A selection of 04 profiles" className="mb-12 md:mb-16" />
          <div className="grid sm:grid-cols-3 gap-7">
            {TEAM.slice(0, 3).map((m, i) => (
              <Reveal key={m.id} delay={i * 90}>
                <Link href="/team" className="group block">
                  <div className="aspect-[4/5] overflow-hidden bg-[#dedad0]">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover photo-archival group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-4 border-t border-[#141714]/20 mt-4">
                    <div>
                      <div className="mono-fine text-[#AF8C4A]">{m.role}</div>
                      <h3 className="text-[20px] font-bold tracking-[-0.03em] mt-1">{m.name}</h3>
                    </div>
                    <Arrow size={15} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-end">
            <LineLink href="/team">Meet all the people</LineLink>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#141714] text-[#FAF9F5] py-20 md:py-28">
        <div className="shell">
          <DimensionRule label="NEXT STEP / COMMISSION" dark />
          <div className="grid md:grid-cols-12 gap-8 items-end mt-12">
            <h2 className="md:col-span-8 display-lg">
              Let&apos;s put the <span className="editorial-accent text-[#C9AB74]">drawing</span> on the table.
            </h2>
            <div className="md:col-span-4 md:text-right">
              <Link href="/contact" className="solid-btn solid-btn-light">
                Get in Touch <Arrow size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
