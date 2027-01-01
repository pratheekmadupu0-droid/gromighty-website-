"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Layers, Minus, X } from "lucide-react";
import {
  PACKAGE_COMPARISON,
  SOLUTION_PACKAGES,
  type SolutionPackage,
} from "@/data/packages";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

function IntensityMark({
  intensity,
}: {
  intensity: SolutionPackage["accentIntensity"];
}) {
  const count =
    intensity === "subtle"
      ? 1
      : intensity === "medium"
        ? 2
        : intensity === "strong"
          ? 3
          : 4;
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {[1, 2, 3, 4].map((dot) => (
        <span
          key={dot}
          className={cn(
            "h-1.5 w-5 transition-colors",
            dot <= count ? "bg-[#36D6E7]" : "bg-[#F5F8FF]/14"
          )}
        />
      ))}
    </div>
  );
}

export function PackagesSection() {
  const [selected, setSelected] = useState<SolutionPackage | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <section
      id="packages"
      className="relative border-t border-[#F5F8FF]/8 bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="04 — Solution Packages"
            title="Tailored architecture. Never one-size-fits-all."
            description="Four structured solution tiers designed around business maturity. All engagements are scoped and quoted individually after discovery — with no generic pricing tables."
          />

          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="inline-flex shrink-0 items-center gap-2.5 border border-[#36D6E7]/60 bg-[#36D6E7]/10 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] transition-all duration-300 hover:bg-[#36D6E7] hover:text-[#040F20]"
          >
            <Layers className="h-4 w-4 text-[#36D6E7]" />
            Compare Solutions
          </button>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {SOLUTION_PACKAGES.map((pkg) => (
            <motion.article
              key={pkg.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "group relative flex flex-col justify-between border p-8 transition-colors duration-300 md:p-10",
                pkg.accentIntensity === "maximum"
                  ? "border-[#36D6E7]/55 bg-[#0B2347]"
                  : "border-[#F5F8FF]/12 bg-[#040F20]/55 hover:border-[#36D6E7]/45 hover:bg-[#0B2347]/70"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 h-[2px] bg-[#36D6E7] transition-opacity duration-500",
                  pkg.accentIntensity === "maximum"
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                )}
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-xs tracking-[0.22em] text-[#36D6E7]">
                    PACKAGE {pkg.number}
                  </span>
                  <IntensityMark intensity={pkg.accentIntensity} />
                </div>

                <h3 className="font-heading mt-6 text-2xl font-medium uppercase leading-[1.06] tracking-[-0.025em] text-[#F5F8FF] md:text-3xl">
                  {pkg.name}
                </h3>
                <p className="mt-3 text-[15px] font-medium text-[#36D6E7]/90">
                  {pkg.tagline}
                </p>
                <p className="mt-4 text-[14px] leading-[1.7] text-[#F5F8FF]/65">
                  {pkg.audience}
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-[#F5F8FF]/10 pt-6">
                  {pkg.features.slice(0, 6).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[14px] text-[#F5F8FF]/82"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#36D6E7]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {pkg.features.length > 6 && (
                    <li className="pl-7 text-[12px] uppercase tracking-[0.14em] text-[#F5F8FF]/50">
                      + {pkg.features.length - 6} additional capabilities
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-9 flex flex-col gap-3 border-t border-[#F5F8FF]/10 pt-6 sm:flex-row">
                <Link
                  href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#36D6E7] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
                >
                  {pkg.ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(pkg)}
                  className="inline-flex items-center justify-center border border-[#F5F8FF]/20 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] transition-colors hover:border-[#36D6E7] hover:text-[#36D6E7]"
                >
                  Explore Package
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-[13px] text-[#F5F8FF]/52">
          All deliverables, integrations, and timelines depend on your specific
          business requirements and agreed project scope.
        </p>
      </div>

      {/* Explore Package Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#040F20]/82 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pkg-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#36D6E7]/40 bg-[#071A35] p-8 md:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close package details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-[#F5F8FF]/18 text-[#F5F8FF] transition-colors hover:border-[#36D6E7] hover:text-[#36D6E7]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-display text-xs tracking-[0.22em] text-[#36D6E7]">
                PACKAGE {selected.number}
              </span>
              <h3
                id="pkg-modal-title"
                className="font-heading mt-3 text-3xl font-medium uppercase tracking-[-0.025em] text-[#F5F8FF]"
              >
                {selected.name}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#F5F8FF]/72">
                {selected.summary}
              </p>

              <ul className="mt-7 grid gap-3 border-t border-[#F5F8FF]/12 pt-6 sm:grid-cols-2">
                {selected.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[14px] text-[#F5F8FF]/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#36D6E7]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-l-2 border-[#36D6E7] pl-4 text-[13px] leading-[1.6] text-[#F5F8FF]/65">
                {selected.recommendedNote} Deliverables depend on the
                client&apos;s requirements and agreed project scope.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contact?package=${encodeURIComponent(selected.name)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#36D6E7] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
                >
                  {selected.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="border border-[#F5F8FF]/20 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] hover:border-[#36D6E7]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Matrix Modal */}
      <AnimatePresence>
        {compareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompareOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#040F20]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="compare-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-5xl overflow-auto border border-[#36D6E7]/40 bg-[#071A35] p-6 md:p-10"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <span className="font-display text-xs tracking-[0.22em] text-[#36D6E7]">
                    SOLUTION MATRIX
                  </span>
                  <h3
                    id="compare-modal-title"
                    className="font-heading mt-2 text-2xl font-medium uppercase tracking-[-0.02em] text-[#F5F8FF] md:text-3xl"
                  >
                    Compare GROMIGHTY Packages
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison matrix"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F5F8FF]/18 text-[#F5F8FF] hover:border-[#36D6E7] hover:text-[#36D6E7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile stacked card comparison (zero horizontal scrolling) */}
              <div className="space-y-3 md:hidden">
                {PACKAGE_COMPARISON.map((row) => {
                  const tiers: Array<{ label: string; value: boolean | string }> = [
                    { label: "Presence", value: row.presence },
                    { label: "Growth", value: row.growth },
                    { label: "Intelligent", value: row.intelligent },
                    { label: "Transform", value: row.transformation },
                  ];
                  return (
                    <div
                      key={row.capability}
                      className="border border-[#F5F8FF]/12 bg-[#040F20]/55 p-4"
                    >
                      <p className="text-[13px] font-medium text-[#F5F8FF]">
                        {row.capability}
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {tiers.map((tier) => (
                          <div
                            key={tier.label}
                            className="flex items-center justify-between border border-[#F5F8FF]/8 bg-[#071A35]/70 px-2.5 py-2 text-[11px]"
                          >
                            <span className="font-display uppercase tracking-[0.1em] text-[#F5F8FF]/55">
                              {tier.label}
                            </span>
                            {tier.value === true ? (
                              <Check className="h-3.5 w-3.5 text-[#36D6E7]" />
                            ) : tier.value === false ? (
                              <Minus className="h-3.5 w-3.5 text-[#F5F8FF]/25" />
                            ) : (
                              <span className="text-[10px] text-[#36D6E7]">
                                {tier.value}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop / Tablet comparison matrix */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#F5F8FF]/15 text-[11px] uppercase tracking-[0.16em] text-[#36D6E7]">
                      <th className="py-4 pr-4 font-display">Capability</th>
                      <th className="px-3 py-4 font-display">Presence</th>
                      <th className="px-3 py-4 font-display">Growth</th>
                      <th className="px-3 py-4 font-display">Intelligent</th>
                      <th className="px-3 py-4 font-display">Transformation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5F8FF]/10">
                    {PACKAGE_COMPARISON.map((row) => {
                      const renderCell = (value: boolean | string) => {
                        if (value === true)
                          return (
                            <Check
                              className="h-4 w-4 text-[#36D6E7]"
                              aria-label="Included"
                            />
                          );
                        if (value === false)
                          return (
                            <Minus
                              className="h-4 w-4 text-[#F5F8FF]/25"
                              aria-label="Not included"
                            />
                          );
                        return (
                          <span className="text-[12px] text-[#F5F8FF]/78">
                            {value}
                          </span>
                        );
                      };
                      return (
                        <tr key={row.capability}>
                          <td className="py-4 pr-4 font-medium text-[#F5F8FF]/88">
                            {row.capability}
                          </td>
                          <td className="px-3 py-4">{renderCell(row.presence)}</td>
                          <td className="px-3 py-4">{renderCell(row.growth)}</td>
                          <td className="px-3 py-4">
                            {renderCell(row.intelligent)}
                          </td>
                          <td className="px-3 py-4">
                            {renderCell(row.transformation)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="mt-6 text-[12px] text-[#F5F8FF]/52">
                All packages are custom-scoped without fixed published pricing.
                Request a proposal for tailored recommendations.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
