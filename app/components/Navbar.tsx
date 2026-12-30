"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "@/components/Primitives";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Practice" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/plans", label: "House Plans" },
  { href: "/equipment", label: "Plant" },
  { href: "/team", label: "People" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const current = NAV_ITEMS.find((i) => i.href === pathname) || NAV_ITEMS[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[9990]">
        <div className="site-utility">
          <div className="shell flex items-center justify-between gap-4 w-full">
            <div className="flex items-center gap-5">
              <span className="mono-fine hidden sm:inline">
                EST. 2015 &nbsp;·&nbsp; HARARE / JOHANNESBURG
              </span>
              <span className="mono-fine sm:hidden">EST. 2015 · ZW / ZA</span>
              <span className="mono-fine hidden lg:inline text-[#C9AB74]">
                / &nbsp; CURRENT PAGE: {current.label.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="tel:+263123456789" className="mono-fine hover:text-[#C9AB74] transition-colors">
                +263 776476365 +2785346757
              </a>
              <a
                href="mailto:cnaengineers9@gmail.com"
                className="mono-fine hidden md:inline hover:text-[#C9AB74] transition-colors"
              >
                INFO@MTHEMBOCIVILENGINEERS.CO.ZA
              </a>
            </div>
          </div>
        </div>

        <div className={`site-header ${scrolled ? "scrolled" : ""}`}>
          <div className="shell flex items-center justify-between gap-5 h-[78px]">
            <Link href="/" className="wordmark group" aria-label="Mthembo Engineers & Projects — Home">
              <span className="wordmark-main">Mthembo</span>
              <span className="wordmark-rule" />
              <span className="wordmark-sub">ENGINEERS &amp; PROJECTS</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item ${pathname === item.href ? "active" : ""}`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/contact" className="solid-btn hidden xl:inline-flex">
                Start a Project <Arrow size={12} />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="lg:hidden flex items-center gap-3 border border-[#141714]/25 px-4 h-[42px]"
                aria-label="Open navigation"
                aria-expanded={open}
              >
                <span className="mono-label">Menu</span>
                <span className="flex flex-col gap-[5px]">
                  <span className="block w-5 h-[1px] bg-[#141714]" />
                  <span className="block w-5 h-[1px] bg-[#141714]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[9999] bg-[#123528] text-[#FAF9F5] overflow-y-auto">
          <div className="shell min-h-screen flex flex-col">
            <div className="flex items-center justify-between h-[78px] border-b border-[rgba(250,249,245,0.18)]">
              <Link href="/" onClick={() => setOpen(false)} className="wordmark wordmark-light">
                <span className="wordmark-main">Mthembo</span>
                <span className="wordmark-rule" />
                <span className="wordmark-sub">ENGINEERS &amp; PROJECTS</span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mono-label border border-[rgba(250,249,245,0.28)] px-4 py-2 hover:bg-[#FAF9F5] hover:text-[#123528] transition-colors"
                aria-label="Close navigation"
              >
                Close ✕
              </button>
            </div>

            <nav className="flex-1 py-8" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-baseline gap-5 border-b border-[rgba(250,249,245,0.14)] py-3.5 ${
                    pathname === item.href ? "text-[#C9AB74]" : ""
                  }`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  <span className="mono-label text-[#C9AB74] w-8">
                    {String(i).padStart(2, "0")}
                  </span>
                  <span className="text-[clamp(1.9rem,6vw,3.4rem)] font-extrabold uppercase tracking-[-0.045em] leading-none transition-transform duration-300 group-hover:translate-x-2">
                    {item.label}
                  </span>
                  <Arrow size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>

            <div className="grid sm:grid-cols-2 gap-6 border-t border-[rgba(250,249,245,0.18)] py-7">
              <div>
                <div className="mono-fine text-[rgba(250,249,245,0.45)] mb-2">HARARE OFFICE</div>
                <div className="text-sm">Harare, Zimbabwe</div>
              </div>
              <div>
                <div className="mono-fine text-[rgba(250,249,245,0.45)] mb-2">SOUTH AFRICA</div>
                <div className="text-sm">Johannesburg, South Africa</div>
              </div>
              <a href="tel:+263123456789" className="mono-label text-[#C9AB74]">
                +263 123 456 789
              </a>
              <a href="mailto:cnaengineers9@gmail.com" className="mono-label text-[#C9AB74]">
                INFO@MTHEMBO.CO.ZW
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
