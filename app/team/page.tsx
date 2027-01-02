import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Arrow, LineLink, PageBar, SectionIndex } from "@/components/Primitives";
import { STATS, TEAM } from "@/data/site";

export const metadata = {
  title: "People",
  description:
    "The engineers, architects, project managers and leadership behind Mthembo Engineers & Projects.",
};

function MemberCard({ member, large = false }: { member: (typeof TEAM)[number]; large?: boolean }) {
  return (
    <article className="group">
      <div
        className={`overflow-hidden bg-[#dedad0] relative border border-[#141714]/14 ${
          large ? "aspect-[16/11]" : "aspect-[4/5]"
        }`}
      >
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="w-full h-full object-cover photo-archival group-hover:scale-[1.03] transition-transform duration-700"
        />
        <span className="absolute top-4 left-4 mono-fine bg-[#F4F2EC] text-[#141714] px-3 py-1.5">
          {member.index} / 06 · {member.portrait ? "PORTRAIT" : "WORK RECORD"}
        </span>
      </div>
      <div className="pt-5 border-t border-[#141714]/22 mt-4">
        <div className="mono-fine text-[#AF8C4A] mb-2">{member.role}</div>
        <h3
          className={`font-extrabold tracking-[-0.04em] uppercase leading-[1.02] ${
            large ? "text-[clamp(2rem,4vw,3.4rem)]" : "text-[24px]"
          }`}
        >
          {member.name}
        </h3>
        <p className="body-copy text-[#141714]/68 mt-4 max-w-[520px]">{member.bio}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {member.expertise.map((e) => (
            <span
              key={e}
              className="mono-fine border border-[#141714]/20 px-2.5 py-1 text-[#141714]/62"
            >
              {e}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function TeamPage() {
  const [founder, ...rest] = TEAM;

  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="People" sheet="06" note="Leadership & Specialists" />
      </div>

      {/* Bespoke opening — portrait contact sheet on warm paper */}
      <section className="bg-[#F4F2EC] paper-grain pt-14 md:pt-20 pb-20 md:pb-28">
        <div className="shell grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-6">
            <div className="mono-label text-[#AF8C4A] mb-8 flex items-center gap-3">
              <span className="crosshair" />
              REGISTER OF PEOPLE / 06
            </div>
            <h1 className="display-xl">
              The people
              <br />
              behind <span className="editorial-accent text-[#123528]">the work.</span>
            </h1>
            <p className="body-copy text-[#141714]/74 max-w-[460px] mt-9">
              Engineering judgement is carried by people, not logos. Meet the leadership and
              specialist staff who hold the drawing, the programme and the site standard.
            </p>

            <div className="grid grid-cols-2 border-t border-[#141714]/26 mt-12 max-w-[420px]">
              <div className="py-5 pr-5">
                <div className="text-[36px] font-extrabold tracking-[-0.06em] leading-none text-[#123528]">
                  06
                </div>
                <div className="mono-fine text-[#141714]/50 mt-2">PROFILED LEADERS</div>
              </div>
              <div className="py-5 pl-5 border-l border-[#141714]/16">
                <div className="text-[36px] font-extrabold tracking-[-0.06em] leading-none text-[#123528]">
                  50+
                </div>
                <div className="mono-fine text-[#141714]/50 mt-2">ON SITE &amp; IN OFFICE</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 aspect-[3/4] overflow-hidden bg-[#dedad0] relative mt-10">
                <img
                  src={TEAM[1].image}
                  alt={TEAM[1].name}
                  className="w-full h-full object-cover photo-archival"
                />
                <span className="absolute bottom-3 left-3 mono-fine bg-[#F4F2EC] text-[#141714] px-2.5 py-1">
                  {TEAM[1].index} / {TEAM[1].name.toUpperCase()}
                </span>
              </div>
              <div className="col-span-5 flex flex-col gap-3">
                <div className="aspect-[4/5] overflow-hidden bg-[#dedad0] relative">
                  <img
                    src={TEAM[2].image}
                    alt={TEAM[2].name}
                    className="w-full h-full object-cover photo-archival"
                  />
                  <span className="absolute bottom-2 left-2 mono-fine bg-[#F4F2EC] text-[#141714] px-2 py-1">
                    {TEAM[2].index}
                  </span>
                </div>
                <div className="aspect-[4/5] overflow-hidden bg-[#dedad0] relative">
                  <img
                    src={TEAM[3].image}
                    alt={TEAM[3].name}
                    className="w-full h-full object-cover photo-archival"
                  />
                  <span className="absolute bottom-2 left-2 mono-fine bg-[#F4F2EC] text-[#141714] px-2 py-1">
                    {TEAM[3].index}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder spread */}
      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex num="01" title="Founder" note="Profile 01 / 06" className="mb-12 md:mb-16" />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-7">
              <MemberCard member={founder} large />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <div className="mono-label text-[#AF8C4A] mb-6">FOUNDER&apos;S NOTE</div>
              <blockquote className="font-editorial italic text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.12] text-[#123528]">
                “We built this practice to be judged by the buildings that remain standing — and by
                the people who were glad they built with us.”
              </blockquote>
              <div className="border-t border-[#141714]/22 mt-8 pt-6 mono-fine text-[#141714]/55">
                CHRISTOPHER DUBE · FOUNDER &amp; CEO · EST. 2015
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Specialist team */}
      <section className="bg-[#F4F2EC] paper-grain py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="02"
            title="Leadership & Specialists"
            note="Profiles 02 — 06"
            className="mb-12 md:mb-16"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {rest.map((m, i) => (
              <Reveal key={m.id} delay={i * 70}>
                <MemberCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collective band */}
      <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <SectionIndex num="03" title="The Collective" note="Capacity & experience" dark className="mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[rgba(250,249,245,0.22)]">
            {STATS.map((s, i) => (
              <div
                key={s.code}
                className={`py-7 ${i > 0 ? "md:border-l border-[rgba(250,249,245,0.18)] md:pl-7" : ""} ${
                  i % 2 === 1 ? "pl-6 border-l border-[rgba(250,249,245,0.18)]" : ""
                }`}
              >
                <div className="mono-fine text-[#C9AB74] mb-3">FIG. {s.code}</div>
                <div className="text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold leading-none tracking-[-0.06em]">
                  {s.value}
                </div>
                <div className="mono-label text-[rgba(250,249,245,0.55)] mt-3">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="bg-[#141714] text-[#FAF9F5] py-20 md:py-28">
        <div className="shell grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <div className="mono-label text-[#C9AB74] mb-5">CAREERS / JOIN THE PRACTICE</div>
            <h2 className="display-lg">
              Engineers, site agents, <span className="editorial-accent text-[#C9AB74]">tradespeople</span>.
            </h2>
            <p className="body-copy text-[rgba(250,249,245,0.65)] max-w-[560px] mt-6">
              We are always interested in people who take pride in work that will outlive them. Send
              your CV and a note on the work you want to be part of.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-5">
            <Link href="/contact?subject=careers" className="solid-btn solid-btn-light">
              Apply to Join <Arrow size={12} />
            </Link>
            <LineLink href="/about" light>
              About the practice
            </LineLink>
          </div>
        </div>
      </section>
    </main>
  );
}
