"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, MousePointerClick } from "lucide-react";
import { SERVICE_3D_ITEMS } from "@/data/services3d";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const AUTO_ADVANCE_MS = 4500;

const Service3DScene = dynamic(
  () => import("@/components/three/services/Service3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#36D6E7]/60">
        Initialising 3D Stage...
      </div>
    ),
  }
);

export function InteractiveServices3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [lastInteraction, setLastInteraction] = useState<string | null>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reduced = usePrefersReducedMotion();

  const current = SERVICE_3D_ITEMS[activeIndex];
  const total = SERVICE_3D_ITEMS.length;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatic self-advancing showcase reel
  useEffect(() => {
    if (reduced || !isVisible || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setLastInteraction(null);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [reduced, isVisible, isPaused, total]);

  return (
    <section
      ref={sectionRef}
      id="services-3d"
      className="relative overflow-hidden border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Interactive 3D Exhibition"
            title="Nine capabilities. Nine bespoke 3D systems."
            description="An automated showcase cycling through all nine interactive 3D capability systems. Hover the stage to pause and inspect, or click directly on any 3D object."
          />

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {SERVICE_3D_ITEMS.map((item, idx) => (
                <span
                  key={item.id}
                  className={cn(
                    "h-1.5 transition-all duration-300",
                    idx === activeIndex
                      ? "w-7 bg-[#36D6E7]"
                      : idx < activeIndex
                        ? "w-2 bg-[#36D6E7]/45"
                        : "w-2 bg-[#F5F8FF]/18"
                  )}
                />
              ))}
            </div>
            <span className="font-display shrink-0 text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
              {current.index} / 09 — {current.shortLabel}
            </span>
          </div>
        </div>

        {/* Continuous auto-fill progress rail */}
        <div className="mt-8 h-[2px] w-full overflow-hidden bg-[#F5F8FF]/10">
          {!reduced && isVisible && !isPaused ? (
            <motion.div
              key={`progress-${activeIndex}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
              className="h-full bg-[#36D6E7]"
            />
          ) : (
            <div
              className="h-full bg-[#36D6E7] transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
            />
          )}
        </div>

        {/* Split Stage: Shared 3D Canvas left + Auto-synced copy panel right */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-8 grid items-stretch gap-8 lg:grid-cols-12"
        >
          <div className="relative h-[300px] overflow-hidden border border-[#36D6E7]/28 bg-[#071A35]/55 sm:h-[380px] md:h-[490px] lg:col-span-7">
            <div
              aria-hidden="true"
              className="hairline-grid pointer-events-none absolute inset-0 opacity-35"
            />
            <div
              aria-hidden="true"
              className="cyan-radial-glow pointer-events-none absolute inset-0 m-auto h-[420px] w-[420px] opacity-65"
            />

            {!reduced ? (
              <div className="relative z-10 h-full w-full">
                <Service3DScene
                  activeId={current.id}
                  isActive={isVisible}
                  isMobile={isMobile}
                  onInteract={(label) => setLastInteraction(label)}
                />
              </div>
            ) : (
              <div className="relative z-10 flex h-full flex-col items-center justify-center p-8 text-center">
                <span className="font-display text-xs uppercase tracking-[0.22em] text-[#36D6E7]">
                  {current.index} · {current.shortLabel}
                </span>
                <p className="font-heading mt-3 text-3xl text-[#F5F8FF]">
                  {current.title}
                </p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 border border-[#F5F8FF]/15 bg-[#040F20]/82 px-3 py-1.5 text-[11px] text-[#F5F8FF]/72 backdrop-blur-sm">
                <MousePointerClick className="h-3.5 w-3.5 text-[#36D6E7]" />
                {isPaused ? "Paused while hovering · " : ""}
                {current.interactionHint}
              </span>
              {lastInteraction && (
                <span className="border border-[#36D6E7]/60 bg-[#36D6E7]/15 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-[#36D6E7] backdrop-blur-sm">
                  Active: {lastInteraction}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between border border-[#F5F8FF]/12 bg-[#071A35]/45 p-8 md:p-10 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-display text-[11px] uppercase tracking-[0.22em] text-[#36D6E7]">
                  {current.category} · {current.index}
                </span>
                <h3 className="font-heading mt-4 text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-[#F5F8FF]">
                  {current.title}
                </h3>
                <p className="mt-3 text-[15px] font-medium text-[#36D6E7]/90">
                  {current.tagline}
                </p>
                <p className="mt-5 text-[15px] leading-[1.72] text-[#F5F8FF]/70">
                  {current.description}
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-[#F5F8FF]/10 pt-6">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[#F5F8FF]/84"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#36D6E7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {current.disclaimer && (
                  <p className="mt-5 border-l-2 border-[#36D6E7]/50 pl-3 text-[12px] leading-[1.5] text-[#F5F8FF]/50">
                    {current.disclaimer}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#F5F8FF]/10 pt-6 sm:flex-row">
              <Link
                href={`/contact?service=${encodeURIComponent(current.ctaService)}`}
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#36D6E7] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
              >
                Request a Proposal
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/services/${current.routeSlug}`}
                className="inline-flex items-center justify-center border border-[#F5F8FF]/20 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] transition-colors hover:border-[#36D6E7] hover:text-[#36D6E7]"
              >
                Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
