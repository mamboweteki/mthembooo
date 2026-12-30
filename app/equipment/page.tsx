import Reveal from "@/components/Reveal";
import FleetViewer from "@/components/FleetViewer";
import { PageBar, SectionIndex } from "@/components/Primitives";
import { EQUIPMENT } from "@/data/site";

export const metadata = {
  title: "Plant & Equipment",
  description:
    "Mthembo's owned plant fleet: Caterpillar dozers and excavators, haulage, cranes, compaction, power and dewatering equipment across Zimbabwe and South Africa.",
};

export default function EquipmentPage() {
  return (
    <main>
      <div className="pt-[110px] md:pt-[142px]">
        <PageBar title="Plant & Fleet" sheet="05" note="Owned Plant Register" />
      </div>

      {/* Bespoke opening — machinery yard ledger, dark charcoal with offset photo stack */}
      <section className="bg-[#141714] text-[#FAF9F5] pt-14 md:pt-20 pb-0 overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <Reveal className="lg:col-span-6">
              <div className="mono-label text-[#C9AB74] mb-8 flex items-center gap-3">
                <span className="crosshair" />
                PLANT REGISTER / OWNED FLEET
              </div>
              <h1 className="display-xl">
                Own plant.
                <br />
                <span className="editorial-accent text-[#C9AB74]">Own operators.</span>
              </h1>
              <p className="body-copy text-[rgba(250,249,245,0.7)] max-w-[480px] mt-9">
                Control of machinery is control of the programme. Twelve registered units —
                earthmoving, excavation, haulage, lifting, compaction, power and dewatering —
                maintained and deployed by our own crews.
              </p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 aspect-[4/5] overflow-hidden bg-[#232925] relative">
                  <img
                    src="/media/plant-excavator.jpg"
                    alt="Hydraulic excavator in the Mthembo plant fleet"
                    className="w-full h-full object-cover photo-archival"
                  />
                  <span className="absolute bottom-3 left-3 mono-fine bg-[#F4F2EC] text-[#141714] px-2.5 py-1.5">
                    PL-002 / EXCAVATION
                  </span>
                </div>
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="aspect-[4/3] overflow-hidden bg-[#232925] relative">
                    <img
                      src="/media/plant-dozer.jpg"
                      alt="Caterpillar dozer on site"
                      className="w-full h-full object-cover photo-archival"
                    />
                    <span className="absolute bottom-2 left-2 mono-fine bg-[#F4F2EC] text-[#141714] px-2 py-1">
                      PL-001
                    </span>
                  </div>
                  <div className="flex-1 bg-[#123528] p-5 flex flex-col justify-between border border-[rgba(250,249,245,0.14)]">
                    <span className="mono-fine text-[#C9AB74]">FLEET STATUS</span>
                    <div className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold tracking-[-0.05em] leading-none">
                      12 Units
                    </div>
                    <span className="mono-fine text-[rgba(250,249,245,0.5)]">
                      HIRE / CONTRACT DEPLOYMENT
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Unit code ticker */}
          <Reveal delay={180} className="mt-12 md:mt-16 border-t border-[rgba(250,249,245,0.2)]">
            <div className="flex flex-wrap gap-x-6 gap-y-2 py-4 mono-fine text-[rgba(250,249,245,0.42)]">
              {EQUIPMENT.map((e) => (
                <span key={e.code} className="whitespace-nowrap">
                  <span className="text-[#C9AB74]">{e.code}</span> {e.name.toUpperCase()}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#EAE7DE] py-20 md:py-28">
        <div className="shell">
          <SectionIndex
            num="01"
            title="Plant Register"
            note="Select a unit for technical data"
            className="mb-10 md:mb-14"
          />
          <FleetViewer />
        </div>
      </section>

      <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
        <div className="shell relative">
          <SectionIndex
            num="02"
            title="Why It Matters"
            note="Fleet / Delivery control"
            dark
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            {[
              {
                n: "A",
                title: "Programme certainty",
                copy: "Machines are allocated against the construction schedule rather than hired ad hoc when a trade falls behind.",
              },
              {
                n: "B",
                title: "Known condition",
                copy: "Our own mechanics maintain every unit, with service records and daily pre-start checks on site.",
              },
              {
                n: "C",
                title: "Single accountability",
                copy: "Earthworks, loading and haulage sit under one site manager — one point of instruction and one standard of safety.",
              },
            ].map((item, i) => (
              <Reveal key={item.n} delay={i * 90} className="border-t border-[rgba(250,249,245,0.22)] pt-6">
                <div className="mono-label text-[#C9AB74] mb-7">NOTE {item.n}</div>
                <h3 className="text-[24px] font-extrabold uppercase tracking-[-0.035em] mb-4">
                  {item.title}
                </h3>
                <p className="body-copy text-[rgba(250,249,245,0.65)]">{item.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
