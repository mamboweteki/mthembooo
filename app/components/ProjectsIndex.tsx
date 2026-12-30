"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/Primitives";
import { PROJECTS, PROJECT_CATEGORIES, type Project } from "@/data/site";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ProjectsIndex() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category]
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

  const move = (dir: number) => {
    if (!active) return;
    const idx = filtered.findIndex((p) => p.id === active.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setActive(filtered[next]);
  };

  return (
    <>
      {/* Filter rail */}
      <div className="bg-[#F4F2EC] border-y border-[#141714]/18">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-4 py-2 mono-label transition-colors border ${
                  category === c
                    ? "bg-[#123528] text-[#FAF9F5] border-[#123528]"
                    : "border-transparent text-[#141714]/55 hover:text-[#141714] hover:border-[#141714]/20"
                }`}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mono-fine text-[#141714]/50">
            INDEX: {String(filtered.length).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} WORKS
          </div>
        </div>
      </div>

      {/* Editorial portfolio grid */}
      <section className="bg-[#EAE7DE] py-16 md:py-24">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-x-8 lg:gap-x-10 gap-y-14 lg:gap-y-20 items-start">
            {filtered.map((p, i) => {
              const wide = SPANS[i % 4].includes("7");
              return (
                <article key={p.id} className={`col-span-1 md:col-span-6 ${SPANS[i % 4]}`}>
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    className="group block w-full text-left"
                    aria-label={`Open project details for ${p.title}`}
                  >
                    <figure>
                      <div
                        className={`overflow-hidden bg-[#dedad0] relative ${
                          wide ? "aspect-[16/11]" : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover photo-muted group-hover:scale-[1.035] transition-transform duration-700"
                        />
                        <span className="absolute top-4 left-4 mono-fine bg-[#F4F2EC] text-[#141714] px-3 py-1.5">
                          {p.ref}
                        </span>
                        <span className="absolute bottom-4 right-4 mono-fine bg-[#123528] text-[#FAF9F5] px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                          OPEN SHEET <Arrow size={11} />
                        </span>
                      </div>
                      <figcaption className="pt-4 border-t border-[#141714]/22 mt-4 flex items-start justify-between gap-4">
                        <div>
                          <div className="mono-fine text-[#AF8C4A] mb-1.5">
                            {p.category} / {p.location} / {p.year}
                          </div>
                          <h2 className="text-[clamp(1.25rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.035em] uppercase group-hover:text-[#123528] transition-colors">
                            {p.title}
                          </h2>
                        </div>
                        <span className="mono-fine text-[#141714]/45 pt-1">{p.area}</span>
                      </figcaption>
                    </figure>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project detail drawer */}
      {active && (
        <div
          className="overlay-backdrop"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <div
            className="drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <div className="sticky top-0 z-10 bg-[#F4F2EC] border-b border-[#141714]/18 flex items-center justify-between px-6 md:px-10 h-[68px]">
              <span className="mono-label text-[#123528]">
                PROJECT SHEET / {active.ref}
              </span>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="mono-label border border-[#141714]/25 px-4 py-2 hover:bg-[#141714] hover:text-[#FAF9F5] transition-colors"
              >
                Close ✕
              </button>
            </div>

            <div className="px-6 md:px-10 py-8 md:py-12">
              <div className="mono-fine text-[#AF8C4A] mb-4">
                {active.category} / {active.year}
              </div>
              <h2 className="display-lg mb-8">{active.title}</h2>
              <div className="aspect-[16/10] overflow-hidden bg-[#dedad0] border border-[#141714]/16">
                <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
              </div>

              <div className="grid md:grid-cols-12 gap-8 mt-10">
                <div className="md:col-span-7">
                  <div className="mono-label text-[#AF8C4A] mb-4">PROJECT NOTE</div>
                  <p className="body-copy text-[#141714]/78">{active.description}</p>
                  <div className="mono-label text-[#AF8C4A] mt-9 mb-4">SCOPE OF WORKS</div>
                  <ul className="border-t border-[#141714]/18">
                    {active.scope.map((s) => (
                      <li
                        key={s}
                        className="flex items-center gap-3 py-3 border-b border-[#141714]/14 text-[14px]"
                      >
                        <span className="crosshair text-[#AF8C4A]" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-5">
                  <div className="mono-label text-[#AF8C4A] mb-4">SPECIFICATION</div>
                  <dl className="border-t border-[#141714]/25">
                    <div className="spec-row"><dt>Drawing ref</dt><dd>{active.ref}</dd></div>
                    <div className="spec-row"><dt>Location</dt><dd>{active.location}</dd></div>
                    <div className="spec-row"><dt>Gross area</dt><dd>{active.area}</dd></div>
                    <div className="spec-row"><dt>Programme</dt><dd>{active.duration}</dd></div>
                    <div className="spec-row"><dt>Completion</dt><dd>{active.year}</dd></div>
                    <div className="spec-row"><dt>Sector</dt><dd>{active.category}</dd></div>
                  </dl>
                  <Link
                    href="/contact"
                    className="solid-btn w-full mt-8"
                    onClick={() => setActive(null)}
                  >
                    Enquire About a Similar Build <Arrow size={12} />
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#141714]/22 mt-12 pt-6">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="mono-label hover:text-[#123528] transition-colors"
                >
                  ← Previous sheet
                </button>
                <span className="mono-fine text-[#141714]/45">
                  {String(filtered.findIndex((p) => p.id === active.id) + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="mono-label hover:text-[#123528] transition-colors"
                >
                  Next sheet →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
