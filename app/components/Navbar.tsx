"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "@/components/Primitives";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Practice" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/projects", label: "Projects" },
  { href: "/plans", label: "House Plans" },
  { href: "/equipment", label: "Plant" },
  { href: "/team", label: "People" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_SUB_ITEMS = [
  { href: "/services/brickwork-plastering", label: "Brickwork & Plastering" },
  { href: "/services/roofing-timberwork", label: "Roofing & Timberwork" },
  { href: "/services/renovations-refurbishing", label: "Renovations & Refurbishing" },
  { href: "/services/painting", label: "Painting" },
  { href: "/services/plumbing", label: "Plumbing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const current = NAV_ITEMS.find((i) => i.href === pathname) || NAV_ITEMS[0];
  const isServicePage = pathname.startsWith("/services/");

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
                cnaengineers9@gmail.com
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
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`nav-item flex items-center gap-1 ${
                      pathname === item.href || (item.hasDropdown && isServicePage) ? "active" : ""
                    }`}
                    aria-current={pathname === item.href || (item.hasDropdown && isServicePage) ? "page" : undefined}
                    onMouseEnter={() => item.hasDropdown && setServicesOpen(true)}
                    onMouseLeave={() => item.hasDropdown && setServicesOpen(false)}
                  >
                    {item.label}
                    {item.hasDropdown && <Arrow size={8} className="rotate-90" />}
                  </Link>
                  {item.hasDropdown && (
                    <div
                      className={`absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible-all duration-200 ${
                        servicesOpen ? "opacity-100 visible" : ""
                      }`}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="bg-[#141714] border border-[rgba(250,249,245,0.18)] min-w-[240px] py-2">
                        {SERVICE_SUB_ITEMS.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2 text-[14px] text-[rgba(250,249,245,0.72)] hover:text-[#C9AB74] hover:bg-[rgba(201,171,116,0.1)] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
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
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      if (!item.hasDropdown) setOpen(false);
                    }}
                    className={`group flex items-baseline gap-5 border-b border-[rgba(250,249,245,0.14)] py-3.5 ${
                      pathname === item.href || (item.hasDropdown && isServicePage) ? "text-[#C9AB74]" : ""
                    }`}
                    aria-current={pathname === item.href || (item.hasDropdown && isServicePage) ? "page" : undefined}
                  >
                    <span className="mono-label text-[#C9AB74] w-8">
                      {String(i).padStart(2, "0")}
                    </span>
                    <span className="text-[clamp(1.9rem,6vw,3.4rem)] font-extrabold uppercase tracking-[-0.045em] leading-none transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                    {item.hasDropdown && <Arrow size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </Link>
                  {item.hasDropdown && (
                    <div className="pl-13 border-b border-[rgba(250,249,245,0.14)]">
                      {SERVICE_SUB_ITEMS.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className={`block py-3 pl-5 text-[15px] text-[rgba(250,249,245,0.68)] hover:text-[#C9AB74] transition-colors ${
                            pathname === sub.href ? "text-[#C9AB74]" : ""
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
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
                cnaengineers9@gmail.com
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
