"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-list",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        ".process-step",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="05 — Our Process"
          title="Disciplined delivery from concept to evolution."
          description="Every project follows a structured six-stage methodology engineered for clarity, alignment, and dependable execution."
        />

        <div className="process-list relative mt-20">
          {/* Background structural spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[23px] top-0 w-px bg-[#F5F8FF]/10 md:left-[39px]"
          />
          {/* Scroll-scrubbed cyan progress spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[23px] top-0 w-px origin-top bg-[#36D6E7] md:left-[39px]"
          />

          <div className="space-y-10 md:space-y-14">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="process-step relative grid grid-cols-[48px_1fr] gap-6 md:grid-cols-[80px_1fr] md:gap-10"
              >
                <div className="relative flex justify-center pt-1">
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-[#36D6E7]/60 bg-[#071A35] font-display text-xs tracking-[0.16em] text-[#36D6E7] md:h-16 md:w-16 md:text-sm">
                    {step.number}
                  </span>
                </div>

                <div className="border-b border-[#F5F8FF]/10 pb-10 md:grid md:grid-cols-12 md:items-start md:gap-8 md:pb-12">
                  <div className="md:col-span-5">
                    <h3 className="font-heading text-2xl font-medium uppercase tracking-[-0.02em] text-[#F5F8FF] md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium text-[#36D6E7]/90">
                      {step.summary}
                    </p>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.72] text-[#F5F8FF]/66 md:col-span-7 md:mt-1">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
