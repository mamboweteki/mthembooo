"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SERVICES = [
  { label: "Brickwork & Plastering", href: "/services/brickwork-plastering" },
  { label: "Roofing & Timberwork", href: "/services/roofing-timberwork" },
  { label: "Renovations & Refurbishing", href: "/services/renovations-refurbishing" },
  { label: "Painting", href: "/services/painting" },
  { label: "Plumbing", href: "/services/plumbing" },
];

export default function ServiceSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SERVICES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:block mb-12">
      <p className="mono-label text-[#C9AB74] text-[14px] mb-4">OUR SERVICES</p>
      <div className="grid lg:grid-cols-5 gap-3">
        {SERVICES.map((service, index) => (
          <Link
            key={service.href}
            href={service.href}
            className={`px-4 py-2 mono-label border transition-all duration-500 text-center ${
              index === currentIndex
                ? "bg-[#C9AB74] text-[#0F241B] border-[#C9AB74] font-bold"
                : "bg-[#123528] text-[#FAF9F5] border-[#123528] opacity-60 hover:opacity-100"
            }`}
          >
            {service.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
