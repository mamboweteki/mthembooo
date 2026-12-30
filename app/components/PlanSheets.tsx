"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/Primitives";
import { HOUSE_PLANS, PLAN_ELEVATIONS, PLAN_TYPES, type HousePlan } from "@/data/site";

export default function PlanSheets() {
  const [type, setType] = useState("All");
  const [active, setActive] = useState<HousePlan | null>(null);

  const filtered = useMemo(
    () => (type === "All" ? HOUSE_PLANS : HOUSE_PLANS.filter((p) => p.type === type)),
    [type]
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#141714]/18 py-4 mb-12">
        <div className="flex flex-wrap gap-1">
          {PLAN_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`px-4 py-2 mono-label border transition-colors ${
                type === t
                  ? "bg-[#123528] text-[#FAF9F5] border-[#123528]"
                  : "border-transparent text-[#141714]/55 hover:text-[#141714] hover:border-[#141714]/20"
              }`}
              aria-pressed={type === t}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="mono-fine text-[#141714]/50">
          SHEET INDEX: {String(filtered.length).padStart(2, "0")} / 06
        </span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <article key={p.id}>
            <button
              type="button"
              onClick={() => setActive(p)}
              className="group block w-full text-left border border-[#141714]/22 bg-[#F4F2EC] p-3 transition-colors hover:border-[#123528]"
              aria-label={`Open drawing sheet ${p.sheet} — ${p.name}`}
            >
              <div className="draft-grid bg-[#EAE7DE] aspect-[4/3] overflow-hidden relative flex items-center justify-center">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover photo-muted group-hover:scale-[1.03] transition-transform duration-700 mix-blend-multiply"
                />
                <span className="absolute top-3 left-3 mono-fine bg-[#141714] text-[#FAF9F5] px-2.5 py-1">
                  {p.sheet}
                </span>
                <div className="absolute bottom-3 right-3 w-[96px] h-[56px] border border-[#F4F2EC] overflow-hidden bg-[#141714] shadow-sm">
                  <img
                    src={PLAN_ELEVATIONS[p.id]}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Mini title block */}
              <div className="pt-4 px-1 pb-1">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="mono-fine text-[#AF8C4A]">{p.type}</span>
                  <span className="mono-fine text-[#141714]/45">{p.size}</span>
                </div>
                <h3 className="text-[20px] font-extrabold tracking-[-0.035em] uppercase group-hover:text-[#123528] transition-colors">
                  {p.name}
                </h3>
                <div className="grid grid-cols-3 border-t border-[#141714]/18 mt-4 pt-3 gap-2">
                  <div>
                    <div className="mono-fine text-[#141714]/45">BEDS</div>
                    <div className="text-[17px] font-bold">{p.bedrooms}</div>
                  </div>
                  <div>
                    <div className="mono-fine text-[#141714]/45">BATHS</div>
                    <div className="text-[17px] font-bold">{p.bathrooms}</div>
                  </div>
                  <div className="flex items-end justify-end mono-label text-[#123528] group-hover:gap-2 transition-all">
                    OPEN <Arrow size={11} />
                  </div>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {active && (
        <div
          className="overlay-backdrop items-center justify-center p-4 md:p-8"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <div
            className="bg-[#F4F2EC] w-full max-w-[1060px] max-h-[92vh] overflow-y-auto border border-[#141714]/30"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.sheet} — ${active.name}`}
          >
            <div className="sticky top-0 bg-[#F4F2EC] z-10 border-b border-[#141714]/20 flex items-center justify-between px-6 md:px-8 h-[64px]">
              <span className="mono-label text-[#123528]">
                DRAWING {active.sheet} / {active.name.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="mono-label border border-[#141714]/25 px-4 py-2 hover:bg-[#141714] hover:text-[#FAF9F5] transition-colors"
              >
                Close ✕
              </button>
            </div>

            <div className="grid md:grid-cols-12">
              <div className="md:col-span-7 p-6 md:p-8 border-b md:border-b-0 md:border-r border-[#141714]/18 draft-grid bg-[#EAE7DE] flex items-center">
                <img
                  src={active.image}
                  alt={active.name}
                  className="w-full h-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="md:col-span-5 p-6 md:p-8">
                <div className="mono-fine text-[#AF8C4A] mb-3">{active.type} / {active.sheet}</div>
                <h2 className="text-[30px] font-extrabold uppercase tracking-[-0.04em] leading-none mb-5">
                  {active.name}
                </h2>
                <p className="body-copy text-[#141714]/72">{active.description}</p>

                <figure className="mt-7">
                  <div className="aspect-[16/10] overflow-hidden bg-[#dedad0] border border-[#141714]/16">
                    <img
                      src={PLAN_ELEVATIONS[active.id]}
                      alt={`${active.name} — architectural reference`}
                      className="w-full h-full object-cover photo-muted"
                    />
                  </div>
                  <figcaption className="mono-fine text-[#141714]/45 mt-2">
                    INDICATIVE ELEVATION / MATERIAL &amp; SITE ADAPTATION AVAILABLE
                  </figcaption>
                </figure>

                <div className="mono-label text-[#AF8C4A] mt-8 mb-2">SCHEDULE</div>
                <dl className="border-t border-[#141714]/25">
                  <div className="spec-row"><dt>Sheet</dt><dd>{active.sheet}</dd></div>
                  <div className="spec-row"><dt>Total area</dt><dd>{active.size}</dd></div>
                  <div className="spec-row"><dt>Bedrooms</dt><dd>{active.bedrooms}</dd></div>
                  <div className="spec-row"><dt>Bathrooms</dt><dd>{active.bathrooms}</dd></div>
                  <div className="spec-row"><dt>Typology</dt><dd>{active.type}</dd></div>
                </dl>

                <div className="mono-label text-[#AF8C4A] mt-8 mb-3">PROVISIONS</div>
                <ul className="border-t border-[#141714]/16">
                  {active.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 py-2.5 border-b border-[#141714]/12 text-[14px]"
                    >
                      <span className="crosshair text-[#AF8C4A]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?subject=plans&item=${encodeURIComponent(active.name)}`}
                  className="solid-btn w-full mt-8"
                  onClick={() => setActive(null)}
                >
                  Request This Plan <Arrow size={12} />
                </Link>
                <p className="mono-fine text-[#141714]/45 mt-3 text-center">
                  PLANS CAN BE ADAPTED TO YOUR STAND &amp; BRIEF
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
