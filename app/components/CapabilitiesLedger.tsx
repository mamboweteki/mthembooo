"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow, SectionIndex } from "@/components/Primitives";

const CAPABILITIES = [
  {
    num: "01",
    title: "Residential",
    scope: "Homes, apartments & estates",
    note: "From single dwellings to gated residential developments, built with climate-aware detailing and accountable site supervision.",
    image: "/media/house-modern.jpg",
    ref: "ME-R-2401",
    href: "/services",
  },
  {
    num: "02",
    title: "Commercial",
    scope: "Offices, retail & mixed-use",
    note: "Structural frames, service risers and flexible floor plates designed for commercial operation over decades.",
    image: "/media/project-tower.jpg",
    ref: "ME-C-2302",
    href: "/services",
  },
  {
    num: "03",
    title: "Civil & Infrastructure",
    scope: "Roads, drainage & earthworks",
    note: "Ground preparation, bulk earthworks, water and access infrastructure delivered with our own plant and survey control.",
    image: "/media/plant-dozer.jpg",
    ref: "ME-I-2304",
    href: "/services",
  },
  {
    num: "04",
    title: "Design & Plans",
    scope: "Architectural drawings & custom design",
    note: "A library of proven house plans plus bespoke architectural design tailored to your stand and way of living.",
    image: "/media/blueprint-detail.jpg",
    ref: "A—102",
    href: "/plans",
  },
];

export default function CapabilitiesLedger() {
  const [active, setActive] = useState(0);
  const item = CAPABILITIES[active];

  return (
    <section className="bg-[#123528] text-[#FAF9F5] relative overflow-hidden">
      <div className="absolute inset-0 draft-grid-dark pointer-events-none" />
      <div className="shell relative py-20 md:py-28">
        <SectionIndex
          num="03"
          title="Capabilities / Scope of Works"
          note="Hover or select a discipline"
          dark
          className="mb-12 md:mb-16"
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 border-t border-[rgba(250,249,245,0.18)]">
            {CAPABILITIES.map((c, i) => (
              <div key={c.num} className="border-b border-[rgba(250,249,245,0.18)]">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group w-full text-left py-6 md:py-8 flex items-start gap-5 md:gap-8 transition-colors"
                  aria-pressed={active === i}
                >
                  <span
                    className={`mono-label pt-2 transition-colors ${
                      active === i ? "text-[#C9AB74]" : "text-[rgba(250,249,245,0.4)]"
                    }`}
                  >
                    {c.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3
                        className={`display-md transition-colors ${
                          active === i ? "text-[#FAF9F5]" : "text-[rgba(250,249,245,0.58)]"
                        }`}
                      >
                        {c.title}
                      </h3>
                      <span className="mono-fine text-[rgba(250,249,245,0.45)]">{c.scope}</span>
                    </div>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        active === i ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="body-copy text-[rgba(250,249,245,0.68)] max-w-[520px] pr-4">
                          {c.note}
                        </p>
                        <Link href={c.href} className="line-link text-[#C9AB74] mt-5">
                          Explore {c.title} <Arrow size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-[110px]">
            <figure className="border border-[rgba(250,249,245,0.22)] p-2.5">
              <div className="aspect-[4/3] overflow-hidden bg-[#0F241B]">
                <img
                  key={item.image + item.ref}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover photo-muted animate-[fade-in_0.4s_ease]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 pt-3 px-1 pb-1 mono-fine text-[rgba(250,249,245,0.6)]">
                <span>{item.ref} / {item.title.toUpperCase()}</span>
                <span className="text-[#C9AB74]">{item.num} / 04</span>
              </figcaption>
            </figure>
            <div className="mt-6 flex items-center justify-between mono-fine text-[rgba(250,249,245,0.45)] border-t border-[rgba(250,249,245,0.18)] pt-4">
              <span>CAPABILITY SHEET</span>
              <span>REV. 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
