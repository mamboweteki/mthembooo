import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Arrow, DimensionRule, LineLink, SectionIndex } from "@/components/Primitives";
import ServiceSlideshow from "@/components/ServiceSlideshow";
import ServiceBannerSlideshow from "@/components/ServiceBannerSlideshow";
import { PROJECTS, STATS } from "@/data/site";

const DIRECTORY = [
  {
    href: "/about",
    num: "01",
    title: "Practice",
    desc: "Who we are, how the firm grew, and the standards we hold on every site.",
    thumb: "/media/practice-plan.jpg",
    note: "Profile / Chronology",
  },
  {
    href: "/services",
    num: "02",
    title: "Services",
    desc: "Eight linked disciplines from groundworks and structure to MEP and handover.",
    thumb: "/media/practice-ground.jpg",
    note: "08 Specifications",
  },
  {
    href: "/projects",
    num: "03",
    title: "Projects",
    desc: "Twelve selected residential, commercial, industrial and institutional works.",
    thumb: "/media/project-concrete.jpg",
    note: "12 Plates",
  },
  {
    href: "/plans",
    num: "04",
    title: "House Plans",
    desc: "Six proven residential typologies, drawn to be adapted to your stand.",
    thumb: "/media/blueprint-detail.jpg",
    note: "Sheets A—101 / A—106",
  },
  {
    href: "/equipment",
    num: "05",
    title: "Plant & Fleet",
    desc: "Owned earthmoving, excavation, haulage, lifting and site-power machinery.",
    thumb: "/media/plant-excavator.jpg",
    note: "12 Registered Units",
  },
  {
    href: "/team",
    num: "06",
    title: "People",
    desc: "The engineers, architects and site leaders who carry the work.",
    thumb: "/media/site-crew.jpg",
    note: "Leadership / Collective",
  },
  {
    href: "/contact",
    num: "07",
    title: "Contact",
    desc: "Offices in Harare and Johannesburg. Send a brief or speak to the team.",
    thumb: "/media/project-crane2.jpg",
    note: "Enquiries",
  },
];

const FEATURE = PROJECTS[0];

export default function HomePage() {
  return (
    <main>
      {/* ==========================================================
          HERO — field photography, editorial title, no scroll-sections
          ========================================================== */}
      <section className="relative min-h-[92vh] flex flex-col justify-end bg-[#101913] text-[#FAF9F5] overflow-hidden">
        <div className="absolute inset-0">
          {/* Industrial background hero image */}
          <img
            src="/media/industrial-007.jpg"
            alt="Construction site with heavy machinery"
            className="w-full h-full object-cover object-[center_50%]"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(9,16,12,0.92) 0%, rgba(9,16,12,0.65) 44%, rgba(9,16,12,0.25) 100%), linear-gradient(0deg, rgba(9,16,12,0.8) 0%, rgba(9,16,12,0.15) 48%, rgba(9,16,12,0.35) 100%)",
            }}
          />
          <div className="absolute inset-0 draft-grid-dark opacity-50" />
        </div>

        {/* Service category slideshow */}
        <ServiceSlideshow />

        {/* Diaspora banner */}
        <div className="absolute left-0 right-0 top-[130px] hidden lg:flex justify-center z-10">
          <div className="bg-[#C9AB74] text-[#0F241B] px-6 py-2 mono-label text-[13px] font-bold tracking-wide">
            WE BUILD WHILE YOU ARE AWAY
          </div>
        </div>

        <div className="absolute right-5 md:right-9 top-[150px] bottom-24 hidden lg:flex items-center">
          <span className="axis-label text-[rgba(250,249,245,0.45)]">
            17°49&apos;S 31°02&apos;E — PLATE 00 / HARARE &amp; JOHANNESBURG
          </span>
        </div>

        <div className="shell relative pt-[120px] md:pt-[140px] pb-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mono-label text-[#C9AB74] mb-7 md:mb-9 font-semibold">
              <span className="crosshair" />
              <span className="text-[#FAF9F5]">CONSTRUCTION &amp; CIVIL ENGINEERING</span>
              <span className="text-[rgba(250,249,245,0.6)]">/</span>
              <span className="text-[rgba(250,249,245,0.8)]">EST. 2015</span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="display-xl max-w-[1120px]">
              Mthembo Civil
              <br />
              Engineers
              <br />
              <span className="editorial-accent text-[#C9AB74]">&amp; Projects</span>
            </h1>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 items-end mt-10 md:mt-14">
            <Reveal delay={170} className="lg:col-span-6">
              <p className="body-copy text-[#FAF9F5] max-w-[500px]">
                We design, build and deliver residential, commercial and civil works across Zimbabwe
                and South Africa. Grounded in the ground itself.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-8">
                <Link href="/projects" className="solid-btn solid-btn-light">
                  View Selected Works <Arrow size={12} />
                </Link>
                <LineLink href="/contact" light>
                  Commission a Project
                </LineLink>
              </div>
            </Reveal>

            <Reveal delay={240} className="lg:col-span-5 lg:col-start-8">
              <div className="border border-[rgba(250,249,245,0.25)] p-5 md:p-6 bg-[rgba(16,25,19,0.42)]">
                <div className="flex items-center justify-between mono-fine text-[#C9AB74] border-b border-[rgba(250,249,245,0.18)] pb-3 mb-3">
                  <span>TITLE BLOCK / 000</span>
                  <span>REV 2026</span>
                </div>
                <dl>
                  <div className="spec-row spec-row-light">
                    <dt>Practice</dt>
                    <dd>Engineering &amp; Construction</dd>
                  </div>
                  <div className="spec-row spec-row-light">
                    <dt>Territory</dt>
                    <dd>Zimbabwe / South Africa</dd>
                  </div>
                  <div className="spec-row spec-row-light">
                    <dt>Established</dt>
                    <dd>Harare, 2015</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 md:mt-16 pt-4 border-t border-[rgba(250,249,245,0.18)] flex items-center justify-between gap-4 mono-fine text-[rgba(250,249,245,0.5)]">
            <span>SCALE 1:100 — FIELD RECORD</span>
            <div className="hidden md:flex items-end gap-px h-3 flex-1 max-w-[320px] mx-6 opacity-50">
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="block bg-[#FAF9F5]"
                  style={{ width: 1, height: i % 4 === 0 ? 12 : i % 2 === 0 ? 7 : 4 }}
                />
              ))}
            </div>
            <span>SEVEN SECTIONS →</span>
          </div>
        </div>
      </section>

      {/* Service Banner Slideshow */}
      <ServiceBannerSlideshow />

      {/* ==========================================================
          01 / BRIEF STATEMENT — restrained, compact
          ========================================================== */}
      <section className="bg-[#F4F2EC] paper-grain py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="01"
            title="The Practice"
            note="Mthembo / Profile"
            className="mb-12 md:mb-16"
          />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-7">
              <h2 className="display-lg">
                Structures that answer to <span className="editorial-accent text-[#123528]">ground, climate</span> and time.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5 lg:pt-3">
              <p className="body-copy text-[#141714]/75">
                Good construction is decided long before the first pour. We read the site, test the
                ground, price the work honestly and set out a programme that can be held to account.
                Our own plant keeps the critical path in-house.
              </p>
              <div className="mt-7">
                <LineLink href="/about">Read the practice profile</LineLink>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 md:mt-20">
            <DimensionRule label="PRACTICE IN NUMBERS" />
            <div className="grid grid-cols-2 md:grid-cols-4 mt-7">
              {STATS.slice(0, 4).map((s, i) => (
                <div
                  key={s.code}
                  className={`py-4 ${i > 0 ? "md:border-l md:pl-7 border-[#141714]/16" : ""} ${
                    i % 2 === 1 ? "pl-6 border-l border-[#141714]/16 md:pl-7" : ""
                  }`}
                >
                  <div className="mono-fine text-[#AF8C4A] mb-2">FIG. {s.code}</div>
                  <div className="text-[clamp(2.6rem,4.8vw,4.2rem)] font-extrabold leading-none tracking-[-0.06em] text-[#123528]">
                    {s.value}
                  </div>
                  <div className="mono-label text-[#141714]/55 mt-3">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==========================================================
          02 / DIRECTORY — seven standalone pages, explicit routing
          ========================================================== */}
      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="02"
            title="Site Directory"
            note="Each section has its own dedicated page"
            className="mb-10 md:mb-14"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <Reveal className="lg:col-span-8">
              <h2 className="display-lg">
                Explore the <span className="editorial-accent text-[#123528]">whole practice</span>.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-4 lg:text-right">
              <p className="mono-label text-[#141714]/55 leading-relaxed">
                07 DEDICATED PAGES · FULL SCOPE &amp; SPECIFICATION ON EACH
              </p>
            </Reveal>
          </div>

          <div className="border-t border-[#141714]/30">
            {DIRECTORY.map((item, i) => (
              <Reveal key={item.href} delay={i * 45}>
                <Link href={item.href} className="directory-row group">
                  <span className="mono-label text-[#AF8C4A]">{item.num}</span>
                  <div>
                    <span className="directory-title">{item.title}</span>
                    <p className="directory-desc">{item.desc}</p>
                  </div>
                  <div className="directory-thumb">
                    <img src={item.thumb} alt="" loading="lazy" />
                  </div>
                  <Arrow size={18} className="justify-self-end group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================
          03 / FEATURED PLATE — single project, gateway to portfolio
          ========================================================== */}
      <section className="bg-[#F4F2EC] paper-grain py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="03"
            title="Featured Plate"
            note="Selected from 12 completed works"
            className="mb-12 md:mb-16"
          />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7">
              <Link href="/projects" className="group block relative">
                <div className="aspect-[16/10] overflow-hidden bg-[#dedad0] relative">
                  <img
                    src={FEATURE.image}
                    alt={FEATURE.title}
                    loading="lazy"
                    className="w-full h-full object-cover photo-muted group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 mono-fine bg-[#F4F2EC] text-[#141714] px-3 py-1.5">
                    {FEATURE.ref}
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <div className="mono-label text-[#AF8C4A] mb-4">
                {FEATURE.category} / {FEATURE.location}
              </div>
              <h3 className="display-md mb-6">{FEATURE.title}</h3>
              <p className="body-copy text-[#141714]/72">{FEATURE.description}</p>
              <dl className="border-t border-[#141714]/22 mt-8">
                <div className="spec-row"><dt>Gross area</dt><dd>{FEATURE.area}</dd></div>
                <div className="spec-row"><dt>Programme</dt><dd>{FEATURE.duration}</dd></div>
                <div className="spec-row"><dt>Completion</dt><dd>{FEATURE.year}</dd></div>
              </dl>
              <div className="mt-8">
                <LineLink href="/projects">Open the full portfolio</LineLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==========================================================
          04 / COMMISSION — closing band
          ========================================================== */}
      <section className="bg-[#141714] text-[#FAF9F5] py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <div className="flex items-center gap-3 mono-label text-[#C9AB74] mb-8">
            <span className="crosshair" />
            <span>04 / Commission</span>
          </div>
          <Reveal>
            <h2 className="display-lg max-w-[1100px]">
              Have a site? <span className="editorial-accent text-[#C9AB74]">Let&apos;s build</span> on it.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-12 gap-8 items-end mt-12 border-t border-[rgba(250,249,245,0.18)] pt-8">
            <div className="md:col-span-6">
              <div className="mono-fine text-[rgba(250,249,245,0.45)] mb-2">DIRECT LINE</div>
              <div className="space-y-2">
                <a
                  href="tel:+27785346757"
                  className="text-[20px] font-bold tracking-[-0.03em] hover:text-[#C9AB74] transition-colors block"
                >
                  +27 785 346 757
                </a>
                <a
                  href="tel:+27787777458"
                  className="text-[20px] font-bold tracking-[-0.03em] hover:text-[#C9AB74] transition-colors block"
                >
                  +27 787 777 458
                </a>
                <a
                  href="tel:+26377676476365"
                  className="text-[20px] font-bold tracking-[-0.03em] hover:text-[#C9AB74] transition-colors block"
                >
                  +263 776 764 763 65
                </a>
              </div>
              <div className="mono-fine text-[rgba(250,249,245,0.45)] mt-3">
                HARARE · BULAWAYO · JOHANNESBURG · cnaengineers9@gmail.com
              </div>
            </div>
            <div className="md:col-span-6 flex flex-wrap md:justify-end gap-4">
              <Link href="/contact" className="solid-btn solid-btn-light">
                Start a Project <Arrow size={12} />
              </Link>
              <Link href="/plans" className="outline-btn outline-btn-light">
                Explore House Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
