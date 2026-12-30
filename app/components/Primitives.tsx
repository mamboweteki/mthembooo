import Link from "next/link";
import Reveal from "@/components/Reveal";

export function Arrow({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`arrow ${className}`}
    >
      <path d="M3 13L13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function SectionIndex({
  num,
  title,
  note,
  dark = false,
  className = "",
}: {
  num: string;
  title: string;
  note?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`index-bar ${dark ? "index-bar-dark" : ""} ${className}`}>
      <div className="index-name">
        <span className="index-num">{num}</span>
        <span className="index-title">{title}</span>
      </div>
      {note && <span className="index-note">{note}</span>}
    </Reveal>
  );
}

export function LineLink({
  href,
  children,
  light = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`line-link ${light ? "text-[#FAF9F5]" : "text-[#141714]"} ${className}`}
    >
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

/** Technical dimension line with end ticks — used as a section divider. */
export function DimensionRule({ label, dark = false }: { label?: string; dark?: boolean }) {
  const color = dark ? "rgba(250,249,245,0.45)" : "rgba(20,23,20,0.45)";
  return (
    <div className="flex items-center gap-3 w-full" style={{ color }}>
      <span style={{ width: 1, height: 13, background: color, flex: "none" }} />
      <span style={{ flex: 1, height: 1, background: color, opacity: 0.5 }} />
      {label && <span className="mono-fine" style={{ color }}>{label}</span>}
      <span style={{ flex: 1, height: 1, background: color, opacity: 0.5 }} />
      <span style={{ width: 1, height: 13, background: color, flex: "none" }} />
    </div>
  );
}

/**
 * Breadcrumb / page identification strip.
 * Makes every route explicitly legible as a separate sheet of the site.
 */
export function PageBar({
  title,
  sheet,
  note,
  dark = false,
}: {
  title: string;
  sheet: string;
  note?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`border-b ${
        dark ? "border-[rgba(250,249,245,0.18)] text-[#FAF9F5]" : "border-[#141714]/18 text-[#141714]"
      }`}
    >
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5">
        <div className="flex items-center gap-3 mono-fine">
          <Link
            href="/"
            className={`transition-colors ${dark ? "text-[rgba(250,249,245,0.55)] hover:text-[#C9AB74]" : "text-[#141714]/50 hover:text-[#123528]"}`}
          >
            MTHEMBO
          </Link>
          <span className={dark ? "text-[#C9AB74]" : "text-[#AF8C4A]"}>／</span>
          <span className="font-semibold tracking-[0.16em]">{title.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-5 mono-fine">
          {note && <span className={dark ? "text-[rgba(250,249,245,0.45)]" : "text-[#141714]/45"}>{note}</span>}
          <span className={dark ? "text-[#C9AB74]" : "text-[#AF8C4A]"}>SHEET {sheet}</span>
        </div>
      </div>
    </div>
  );
}
