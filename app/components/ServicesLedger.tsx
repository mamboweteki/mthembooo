"use client";

import { useState } from "react";
import { SERVICES } from "@/data/site";

export default function ServicesLedger() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-[#141714]/30">
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        return (
          <div key={s.num} id={`spec-${s.num}`} className="border-b border-[#141714]/18 scroll-mt-[140px]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group w-full text-left py-7 md:py-9 grid grid-cols-12 gap-4 items-baseline hover:bg-[#F4F2EC] transition-colors px-2 -mx-2"
            >
              <span
                className={`col-span-2 md:col-span-1 mono-label ${
                  isOpen ? "text-[#AF8C4A]" : "text-[#141714]/45"
                }`}
              >
                {s.num}
              </span>
              <span className="col-span-10 md:col-span-6">
                <span
                  className={`block text-[clamp(1.4rem,3vw,2.7rem)] font-extrabold tracking-[-0.04em] uppercase leading-[1.02] transition-colors ${
                    isOpen ? "text-[#123528]" : "text-[#141714] group-hover:text-[#123528]"
                  }`}
                >
                  {s.title}
                </span>
                <span className="mono-fine text-[#141714]/50 mt-2 block">{s.discipline}</span>
              </span>
              <span className="hidden md:block md:col-span-4 body-copy text-[#141714]/65 pr-4">
                {s.description}
              </span>
              <span className="hidden md:block md:col-span-1 text-right mono-label text-[#141714]/60">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div className="grid md:grid-cols-12 gap-6 pb-9 pt-1 px-2 -mx-2">
                <div className="md:col-start-2 md:col-span-5">
                  <div className="mono-fine text-[#AF8C4A] mb-4">INCLUDED IN SCOPE</div>
                  <ul className="border-t border-[#141714]/16">
                    {s.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-3 py-3 border-b border-[#141714]/12 text-[14px] text-[#141714]/80"
                      >
                        <span className="crosshair text-[#AF8C4A]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-start-8 md:col-span-4">
                  <div className="mono-fine text-[#AF8C4A] mb-4">DELIVERY FORMAT</div>
                  <p className="body-copy text-[#141714]/72">{s.deliverables}</p>
                  <div className="mono-fine text-[#141714]/45 mt-6 pt-4 border-t border-[#141714]/16">
                    SPECIFICATION SHEET {s.num} / 08
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
