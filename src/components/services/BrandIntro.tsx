"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { Eyebrow } from "@/components/ui/Eyebrow";

gsap.registerPlugin(ScrollTrigger);

const TICKER_ITEMS = [
  "Digital Experiences",
  "Intelligent Automation",
  "AI Voice Agents",
  "Custom CRM Systems",
  "Mobile Applications",
  "Technical SEO",
  "B2B Research",
];

export function BrandIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-reveal",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );

      if (tickerRef.current) {
        gsap.to(tickerRef.current, {
          xPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="relative overflow-hidden border-t border-[#F5F8FF]/8 bg-[#071A35] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="intro-reveal">
              <Eyebrow>01 — Brand Introduction</Eyebrow>
            </div>
            <h2 className="intro-reveal font-heading mt-6 text-[clamp(2.4rem,5.4vw,5.25rem)] font-medium uppercase leading-[0.95] tracking-[-0.035em] text-[#F5F8FF]">
              Beyond digital.
              <br />
              <span className="text-[#36D6E7]">Into what&apos;s next.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="intro-reveal text-[17px] leading-[1.75] text-[#F5F8FF]/78 md:text-[19px]">
              GROMIGHTY is a Digital &amp; AI Solutions Company built for
              organisations that expect more than an ordinary website.
            </p>
            <p className="intro-reveal mt-5 text-[15px] leading-[1.75] text-[#F5F8FF]/62 md:text-[16px]">
              We combine software engineering, purposeful design, workflow
              automation, customer management systems, and applied AI to help
              businesses sharpen their digital presence, eliminate repetitive
              friction, and operate with greater clarity.
            </p>
            <p className="intro-reveal font-display mt-8 border-l-2 border-[#36D6E7] pl-4 text-[11px] uppercase tracking-[0.2em] text-[#F5F8FF]/85">
              We engineer digital experiences. We automate business. We build the
              future.
            </p>
          </div>
        </div>
      </div>

      {/* Scrubbed horizontal marquee */}
      <div
        aria-hidden="true"
        className="mt-24 overflow-hidden border-y border-[#F5F8FF]/10 py-6"
      >
        <div
          ref={tickerRef}
          className="flex w-max items-center gap-10 whitespace-nowrap pr-10"
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-10">
              <span className="font-heading text-2xl font-medium uppercase tracking-[-0.02em] text-[#F5F8FF]/22 md:text-4xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#36D6E7]/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
