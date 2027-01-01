"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

export function DetailedServices() {
  const [activeCategory, setActiveCategory] = useState(
    SERVICE_CATEGORIES[0].slug
  );
  const [expandedService, setExpandedService] = useState<string | null>(
    SERVICE_CATEGORIES[0].services[0].id
  );

  const current =
    SERVICE_CATEGORIES.find((c) => c.slug === activeCategory) ??
    SERVICE_CATEGORIES[0];

  return (
    <section
      id="detailed-services"
      className="relative border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="03 — Detailed Capabilities"
          title="Built for operational depth."
          description="Explore every service across our four practice areas. Select any discipline to inspect scope, architecture, and practical application."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Left sticky category rail */}
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-2 lg:sticky lg:top-28">
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = category.slug === current.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category.slug);
                      setExpandedService(category.services[0].id);
                    }}
                    className={cn(
                      "group flex items-start justify-between border px-5 py-5 text-left transition-all duration-300",
                      isSelected
                        ? "border-[#36D6E7]/70 bg-[#0B2347]"
                        : "border-[#F5F8FF]/10 bg-transparent hover:border-[#F5F8FF]/25 hover:bg-[#071A35]/60"
                    )}
                  >
                    <div>
                      <span
                        className={cn(
                          "font-display text-[11px] tracking-[0.2em]",
                          isSelected ? "text-[#36D6E7]" : "text-[#F5F8FF]/45"
                        )}
                      >
                        CATEGORY {category.number}
                      </span>
                      <p className="font-heading mt-1.5 text-lg font-medium tracking-[-0.02em] text-[#F5F8FF]">
                        {category.title}
                      </p>
                      <p className="mt-1 text-xs text-[#F5F8FF]/55">
                        {category.services.length} services
                      </p>
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "mt-1 h-4 w-4 shrink-0 transition-transform duration-300",
                        isSelected
                          ? "text-[#36D6E7]"
                          : "text-[#F5F8FF]/30 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F8FF]"
                      )}
                    />
                  </button>
                );
              })}

              <Link
                href={`/services/${current.slug}`}
                className="mt-4 inline-flex items-center justify-center gap-2 border border-[#36D6E7]/45 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36D6E7] transition-colors hover:bg-[#36D6E7] hover:text-[#040F20]"
              >
                Open Dedicated Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right interactive service list */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 border-b border-[#F5F8FF]/12 pb-6">
                  <p className="text-[16px] leading-[1.7] text-[#F5F8FF]/78">
                    {current.philosophy}
                  </p>
                </div>

                <div className="divide-y divide-[#F5F8FF]/10 border-b border-[#F5F8FF]/10">
                  {current.services.map((service, idx) => {
                    const isOpen = expandedService === service.id;
                    return (
                      <div key={service.id} className="py-5">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedService(isOpen ? null : service.id)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-start justify-between gap-6 text-left"
                        >
                          <div className="flex items-start gap-5">
                            <span className="font-display mt-1 text-xs tracking-[0.18em] text-[#36D6E7]/85">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3 className="font-heading text-xl font-medium tracking-[-0.02em] text-[#F5F8FF] transition-colors md:text-2xl">
                                {service.title}
                              </h3>
                              <p className="mt-2 max-w-2xl text-[14px] leading-[1.65] text-[#F5F8FF]/62 md:text-[15px]">
                                {service.shortDescription}
                              </p>
                            </div>
                          </div>
                          <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#F5F8FF]/15 text-[#36D6E7]">
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-10 pr-4 pt-5 md:pl-12">
                                <p className="max-w-2xl border-l border-[#36D6E7]/50 pl-4 text-[14px] leading-[1.7] text-[#F5F8FF]/78">
                                  {service.details}
                                </p>
                                <div className="mt-4 pl-4">
                                  <Link
                                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36D6E7] transition-colors hover:text-[#F5F8FF]"
                                  >
                                    Discuss This Service
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
