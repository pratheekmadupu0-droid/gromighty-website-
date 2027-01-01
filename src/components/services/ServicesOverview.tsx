"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

function CategoryMotif({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24 opacity-60">
        <rect x="18" y="18" width="84" height="84" stroke="#36D6E7" strokeWidth="1" />
        <rect x="34" y="34" width="52" height="52" stroke="#F5F8FF" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="60" cy="60" r="10" stroke="#36D6E7" strokeWidth="1.2" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24 opacity-60">
        <circle cx="32" cy="60" r="10" stroke="#36D6E7" strokeWidth="1.2" />
        <circle cx="88" cy="34" r="10" stroke="#F5F8FF" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="88" cy="86" r="10" stroke="#F5F8FF" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M42 56L78 38M42 64L78 82" stroke="#36D6E7" strokeWidth="1" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24 opacity-60">
        <path d="M16 60H30L40 32L52 88L64 44L76 72L86 60H104" stroke="#36D6E7" strokeWidth="1.3" />
        <circle cx="60" cy="60" r="46" stroke="#F5F8FF" strokeOpacity="0.18" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24 opacity-60">
      <path d="M22 92L52 62L70 74L98 34" stroke="#36D6E7" strokeWidth="1.4" />
      <path d="M84 34H98V48" stroke="#36D6E7" strokeWidth="1.4" />
      <path d="M22 96H98" stroke="#F5F8FF" strokeOpacity="0.28" strokeWidth="1" />
    </svg>
  );
}

export function ServicesOverview() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      className="relative bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="02 — Services Overview"
            title="Four integrated disciplines. One cohesive architecture."
            description="Every engagement is built around connected capabilities — uniting brand-level digital craft, operational automation, AI communication, and responsible digital growth."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 border-b border-[#36D6E7] pb-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF] transition-colors hover:text-[#36D6E7]"
          >
            View All Services
            <ArrowUpRight className="h-4 w-4 text-[#36D6E7]" />
          </Link>
        </div>

        {/* Interactive 4-panel editorial accordion on desktop */}
        <div className="mt-16 flex flex-col gap-3 lg:h-[520px] lg:flex-row">
          {SERVICE_CATEGORIES.map((category, idx) => {
            const isActive = active === idx;
            return (
              <div
                key={category.slug}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-between overflow-hidden border p-7 transition-[flex-grow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-9",
                  isActive
                    ? "border-[#36D6E7]/70 bg-[#0B2347] lg:flex-[2.6]"
                    : "border-[#F5F8FF]/12 bg-[#040F20]/55 hover:border-[#F5F8FF]/28 lg:flex-[0.95]"
                )}
              >
                {/* Top cyan light bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-[2px] bg-[#36D6E7] transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                />

                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm tracking-[0.18em] text-[#36D6E7]">
                    {category.number}
                  </span>
                  <div
                    className={cn(
                      "transition-opacity duration-500",
                      isActive ? "opacity-100" : "hidden lg:block lg:opacity-25"
                    )}
                  >
                    <CategoryMotif index={idx} />
                  </div>
                </div>

                <div className="mt-10 lg:mt-0">
                  <h3 className="font-heading text-2xl font-medium uppercase leading-[1.06] tracking-[-0.025em] text-[#F5F8FF] md:text-3xl">
                    {category.title}
                  </h3>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-500",
                      isActive
                        ? "mt-5 max-h-[320px] opacity-100"
                        : "max-h-0 opacity-0"
                    )}
                  >
                    <p className="max-w-lg text-[15px] leading-[1.7] text-[#F5F8FF]/70">
                      {category.summary}
                    </p>
                    <ul className="mt-5 grid gap-2 text-[13px] text-[#F5F8FF]/80 sm:grid-cols-2">
                      {category.services.slice(0, 4).map((s) => (
                        <li key={s.id} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#36D6E7]" />
                          <span className="truncate">{s.title}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Link
                        href={`/services/${category.slug}`}
                        className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#36D6E7] transition-colors hover:text-[#F5F8FF]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Explore Category
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
