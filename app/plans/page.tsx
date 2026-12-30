import Link from "next/link";
import PlanSheets from "@/components/PlanSheets";
import Reveal from "@/components/Reveal";
import { Arrow, LineLink, PageBar, SectionIndex } from "@/components/Primitives";

export const metadata = {
  title: "House Plans",
  description:
    "Architectural house plans and residential design sheets from Mthembo Engineers & Projects — from compact two-bedroom homes to executive five-bedroom residences.",
};

export default function PlansPage() {
  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="House Plans" sheet="04" note="Drawing Library / A—101 to A—106" />
      </div>

      {/* Bespoke opening — wide drafting desk strip + sheet legend */}
      <section className="bg-[#F4F2EC] paper-grain pb-20 md:pb-28">
        <div className="shell pt-14 md:pt-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <Reveal className="lg:col-span-8">
              <div className="mono-label text-[#AF8C4A] mb-7 flex items-center gap-3">
                <span className="crosshair" />
                RESIDENTIAL DRAWING LIBRARY
              </div>
              <h1 className="display-xl">
                Six plans.
                <br />
                <span className="editorial-accent text-[#123528]">Your stand.</span>
              </h1>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-4">
              <p className="body-copy text-[#141714]/72">
                Proven residential typologies from 120 m² to 350 m². Inspect the drawing, schedule
                and elevation, then adapt it to your site, orientation and brief.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="shell mt-12 md:mt-16">
          <Reveal delay={140}>
            <div className="grid md:grid-cols-12 border border-[#141714]/22 bg-[#EAE7DE]">
              <div className="md:col-span-8 h-[260px] md:h-[360px] overflow-hidden relative draft-grid">
                <img
                  src="/media/blueprint-desk.jpg"
                  alt="Architectural drawings and drafting desk"
                  className="w-full h-full object-cover object-[center_42%] photo-muted"
                />
                <span className="absolute top-4 left-4 mono-fine bg-[#141714] text-[#FAF9F5] px-3 py-1.5">
                  LIBRARY / 06 SHEETS
                </span>
              </div>
              <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#141714]/22">
                <div>
                  <div className="mono-label text-[#AF8C4A] mb-6">TITLE BLOCK</div>
                  <dl>
                    <div className="spec-row"><dt>Sheets</dt><dd>A—101 / A—106</dd></div>
                    <div className="spec-row"><dt>Typologies</dt><dd>2 — 5 bedrooms</dd></div>
                    <div className="spec-row"><dt>Area range</dt><dd>120 — 350 m²</dd></div>
                    <div className="spec-row"><dt>Adaptation</dt><dd>Site specific</dd></div>
                  </dl>
                </div>
                <div className="mono-fine text-[#141714]/50 mt-8 pt-4 border-t border-[#141714]/16">
                  ALL PLANS ISSUED FOR ADAPTATION BY OUR ARCHITECTS
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="01"
            title="Drawing Index"
            note="Select a sheet to inspect"
            className="mb-10 md:mb-14"
          />
          <PlanSheets />
        </div>
      </section>

      {/* Bespoke design band */}
      <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="mono-label text-[#C9AB74] mb-6">CUSTOM DESIGN / A—000</div>
            <h2 className="display-lg">
              Your stand is not <span className="editorial-accent text-[#C9AB74]">a template</span>.
            </h2>
            <p className="body-copy text-[rgba(250,249,245,0.7)] max-w-[540px] mt-7">
              Slope, orientation, views, municipal setbacks and how your family actually lives — all
              of it changes the drawing. Our architects adapt any plan in this library, or draft a
              bespoke design from a blank sheet.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
            <Link href="/contact?subject=plans" className="solid-btn solid-btn-light">
              Commission a Custom Plan <Arrow size={12} />
            </Link>
            <LineLink href="/projects" light>
              See homes we have built
            </LineLink>
          </div>
        </div>
      </section>
    </main>
  );
}
