"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/Primitives";
import { EQUIPMENT, EQUIPMENT_TYPES, type Equipment } from "@/data/site";

export default function FleetViewer() {
  const [type, setType] = useState("All");
  const [selectedId, setSelectedId] = useState<number>(1);

  const filtered = useMemo(
    () => (type === "All" ? EQUIPMENT : EQUIPMENT.filter((e) => e.type === type)),
    [type]
  );

  const active: Equipment =
    filtered.find((e) => e.id === selectedId) || filtered[0] || EQUIPMENT[0];

  const selectType = (t: string) => {
    setType(t);
    const first = t === "All" ? EQUIPMENT[0] : EQUIPMENT.find((e) => e.type === t);
    if (first) setSelectedId(first.id);
  };

  return (
    <div>
      {/* Type rail */}
      <div className="flex flex-wrap items-center gap-x-1 gap-y-2 border-y border-[#141714]/18 py-4 mb-10">
        {EQUIPMENT_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => selectType(t)}
            className={`px-3.5 py-2 mono-label border transition-colors ${
              type === t
                ? "bg-[#141714] text-[#FAF9F5] border-[#141714]"
                : "border-transparent text-[#141714]/55 hover:text-[#141714] hover:border-[#141714]/25"
            }`}
            aria-pressed={type === t}
          >
            {t}
          </button>
        ))}
        <span className="mono-fine text-[#141714]/45 ml-auto">
          {String(filtered.length).padStart(2, "0")} UNITS LISTED
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Plant index */}
        <div className="lg:col-span-6 border-t border-[#141714]/25">
          {filtered.map((e) => {
            const isActive = e.id === active.id;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => setSelectedId(e.id)}
                className={`w-full text-left border-b border-[#141714]/16 py-4 px-3 -mx-3 grid grid-cols-12 gap-3 items-center transition-colors ${
                  isActive ? "bg-[#123528] text-[#FAF9F5]" : "hover:bg-[#F4F2EC]"
                }`}
                aria-pressed={isActive}
              >
                <span
                  className={`col-span-3 mono-fine ${
                    isActive ? "text-[#C9AB74]" : "text-[#AF8C4A]"
                  }`}
                >
                  {e.code}
                </span>
                <span className="col-span-6 text-[15px] md:text-[17px] font-bold tracking-[-0.025em]">
                  {e.name}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-2 mono-fine">
                  <span
                    className="w-[6px] h-[6px] rounded-full flex-none"
                    style={{ background: e.available ? "#C9AB74" : "#A8502C" }}
                  />
                  <span className={isActive ? "text-[rgba(250,249,245,0.75)]" : "text-[#141714]/55"}>
                    {e.available ? "AVAILABLE" : "IN USE"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Technical plate */}
        <div className="lg:col-span-6 lg:sticky lg:top-[110px]">
          <div className="border border-[#141714]/22 bg-[#F4F2EC] p-3 md:p-4">
            <div className="aspect-[16/11] overflow-hidden bg-[#dedad0] relative">
              <img
                key={active.image + active.code}
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover photo-muted animate-[fade-in_0.35s_ease]"
              />
              <span className="absolute top-3 left-3 mono-fine bg-[#141714] text-[#FAF9F5] px-3 py-1.5">
                {active.code}
              </span>
              <span
                className="absolute top-3 right-3 mono-fine px-3 py-1.5 text-[#FAF9F5]"
                style={{ background: active.available ? "#123528" : "#A8502C" }}
              >
                {active.available ? "AVAILABLE" : "DEPLOYED"}
              </span>
            </div>
            <div className="px-1 pt-5 pb-2">
              <div className="mono-fine text-[#AF8C4A] mb-2">{active.type} / PLANT RECORD</div>
              <h3 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.04em] uppercase leading-none">
                {active.name}
              </h3>
              <p className="body-copy text-[#141714]/70 mt-4">{active.description}</p>

              <div className="mono-label text-[#AF8C4A] mt-7 mb-2">TECHNICAL DATA</div>
              <dl className="border-t border-[#141714]/25">
                {active.specs.map((spec, i) => {
                  const split = spec.indexOf(":");
                  const label = split > -1 ? spec.slice(0, split) : `RATING ${i + 1}`;
                  const value = split > -1 ? spec.slice(split + 1).trim() : spec;
                  return (
                    <div key={spec} className="spec-row">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  );
                })}
                <div className="spec-row">
                  <dt>Classification</dt>
                  <dd>{active.type}</dd>
                </div>
                <div className="spec-row">
                  <dt>Status</dt>
                  <dd>{active.available ? "Available for hire" : "Currently deployed"}</dd>
                </div>
              </dl>

              <Link
                href={`/contact?subject=equipment&item=${encodeURIComponent(active.name)}`}
                className="solid-btn w-full mt-7"
              >
                Request {active.code} <Arrow size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
