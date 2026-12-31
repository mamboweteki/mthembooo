import Link from "next/link";
import { Arrow } from "@/components/Primitives";

const DIRECTORY = [
  { href: "/", label: "Home", code: "00" },
  { href: "/about", label: "Practice", code: "01" },
  { href: "/services", label: "Services", code: "02" },
  { href: "/projects", label: "Projects", code: "03" },
  { href: "/plans", label: "House Plans", code: "04" },
  { href: "/equipment", label: "Plant & Fleet", code: "05" },
  { href: "/team", label: "People", code: "06" },
  { href: "/contact", label: "Contact", code: "07" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F241B] text-[#FAF9F5] relative overflow-hidden">
      <div className="absolute inset-0 draft-grid-dark pointer-events-none" />

      <div className="shell relative">
        {/* Title block header */}
        <div className="grid lg:grid-cols-12 gap-10 py-16 md:py-24 border-b border-[rgba(250,249,245,0.18)]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-8">
              <span className="crosshair text-[#C9AB74]" />
              <span className="mono-label text-[#C9AB74]">Drawing Title Block / Rev. 2026</span>
            </div>
            <h2 className="display-lg">
              Built to <span className="editorial-accent text-[#C9AB74]">outlast</span>
              <br />
              the brief.
            </h2>
            <p className="body-copy text-[rgba(250,249,245,0.62)] max-w-[480px] mt-7">
              Construction, civil engineering and disciplined project delivery across Zimbabwe and
              South Africa. Every structure carries the name of the people who built it.
            </p>
            <Link href="/contact" className="solid-btn solid-btn-light mt-9">
              Discuss a Project <Arrow size={12} />
            </Link>
          </div>

          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-8 lg:pl-10">
            <div>
              <div className="mono-fine text-[#C9AB74] mb-5">DIRECTORY</div>
              <ul className="space-y-2.5">
                {DIRECTORY.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline gap-3 text-[13px] text-[rgba(250,249,245,0.72)] hover:text-[#FAF9F5] transition-colors"
                    >
                      <span className="mono-fine text-[rgba(250,249,245,0.35)] group-hover:text-[#C9AB74]">
                        {item.code}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <div className="mono-fine text-[#C9AB74] mb-5">CONTACT</div>
<!-- Updated: 2026-12-31 -->
                <div className="space-y-3 text-[13px] text-[rgba(250,249,245,0.72)]">
                  <a href="tel:+263123456789" className="block hover:text-[#FAF9F5]">
                    +263776476365  +27785346757
                  </a>
                  <a href="mailto:cnaengineers9@gmail.com" className="block hover:text-[#FAF9F5]">
                    info@mthembocivilengineers.co.zw
                  </a>
                  <p className="pt-2 leading-relaxed">
                    Harare, Zimbabwe
                    <br />
                    Johannesburg, South Africa
                  </p>
                </div>
              </div>

              <div>
                <div className="mono-fine text-[#C9AB74] mb-4">FOLLOW</div>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "FB", href: "https://facebook.com" },
                    { label: "IG", href: "https://instagram.com" },
                    { label: "IN", href: "https://linkedin.com" },
                    { label: "WA", href: "https://wa.me/263123456789" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mono-label w-10 h-10 flex items-center justify-center border border-[rgba(250,249,245,0.22)] hover:border-[#C9AB74] hover:text-[#C9AB74] transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="py-7 md:py-11 border-b border-[rgba(250,249,245,0.18)] overflow-hidden">
          <div className="flex items-end justify-between gap-6">
            <span className="display-xl text-[rgba(250,249,245,0.95)] leading-[0.82] select-none">
              MTHEMBO
            </span>
            <span className="mono-fine text-[#C9AB74] pb-2 hidden md:block">
              CIVIL ENGINEERS &amp; PROJECTS
            </span>
          </div>
        </div>

        {/* Technical colophon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-6 py-6 mono-fine text-[rgba(250,249,245,0.48)]">
          <div>
            <span className="text-[#C9AB74]">DWG NO.</span> ME-000 / GEN
          </div>
          <div>
            <span className="text-[#C9AB74]">ORIGIN</span> 17°49&apos;S 31°02&apos;E
          </div>
          <div>© {new Date().getFullYear()} MTHEMBO ENGINEERS &amp; PROJECTS</div>
          <div className="md:text-right">
            WEB BY{" "}
            <a
              href="https://mambotechs.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#C9AB74] hover:text-[#FAF9F5] transition-colors"
            >
              MAMBO TECHNOLOGIES
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
