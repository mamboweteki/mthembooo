"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/Primitives";

const SERVICE_BANNERS = [
  {
    title: "Brickwork & Plastering",
    description: "Quality bricklaying and plastering work for structural walls, partitions and decorative finishes.",
    image: "/media/IMG-20260522-WA0085.jpg",
    href: "/services/brickwork-plastering",
  },
  {
    title: "Roofing & Timberwork",
    description: "Roof construction, repair and refurbishment using timber frames and coverings.",
    image: "/media/IMG-20260522-WA0086.jpg",
    href: "/services/roofing-timberwork",
  },
  {
    title: "Renovations & Refurbishing",
    description: "Structural and architectural transformation of existing spaces.",
    image: "/media/IMG-20260522-WA0087.jpg",
    href: "/services/renovations-refurbishing",
  },
  {
    title: "Painting",
    description: "Interior and exterior painting services with proper surface preparation.",
    image: "/media/IMG-20260522-WA0090.jpg",
    href: "/services/painting",
  },
  {
    title: "Plumbing",
    description: "Complete plumbing installations, repairs and maintenance.",
    image: "/media/IMG-20260522-WA0092.jpg",
    href: "/services/plumbing",
  },
];

export default function ServiceBannerSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SERVICE_BANNERS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentBanner = SERVICE_BANNERS[currentIndex];

  return (
    <section className="relative bg-[#141714] text-[#FAF9F5] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={currentBanner.image}
          alt={currentBanner.title}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141714] via-[#141714]/90 to-[#141714]/60" />
      </div>

      <div className="shell relative py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="mono-label text-[#C9AB74] mb-4 font-semibold">SERVICE SPOTLIGHT</div>
            <h2 className="display-lg mb-6 text-[#FAF9F5]">
              {currentBanner.title}
            </h2>
            <p className="body-copy text-[#FAF9F5] max-w-[600px] mb-8">
              {currentBanner.description}
            </p>
            <Link
              href={currentBanner.href}
              className="solid-btn solid-btn-light inline-flex"
            >
              Learn More <Arrow size={12} />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="flex gap-2">
              {SERVICE_BANNERS.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 flex-1 transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[#C9AB74]"
                      : "bg-[rgba(250,249,245,0.2)] hover:bg-[rgba(250,249,245,0.4)]"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
