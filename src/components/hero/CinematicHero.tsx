"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { Eyebrow } from "@/components/ui/Eyebrow";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-glow",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.4 }
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=1.0"
        )
        .fromTo(
          ".hero-line-inner",
          { yPercent: 108 },
          { yPercent: 0, duration: 1.05, stagger: 0.1 },
          "-=0.65"
        )
        .fromTo(
          ".hero-copy",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.55"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.08 },
          "-=0.55"
        )
        .fromTo(
          ".hero-meta",
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#040F20] pt-24"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Ambient cyan lighting glow */}
      <div
        aria-hidden="true"
        className="hero-glow cyan-radial-glow pointer-events-none absolute right-[-8%] top-1/2 h-[760px] w-[760px] -translate-y-1/2 opacity-90"
      />

      {/* Interactive 3D WebGL Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        {!reducedMotion && (
          <HeroScene
            isMobile={isMobile}
            isActive={isVisible}
            scrollProgress={scrollProgress}
          />
        )}
      </div>

      {/* Soft left legibility gradient so Ice White typography stays razor sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#040F20]/90 via-[#040F20]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#071A35] to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-14 pt-60 sm:px-6 sm:pb-20 sm:pt-44 md:px-12 md:pt-16 lg:px-16 lg:pt-10">
        <div className="max-w-3xl text-center md:text-left">
          <div className="hero-eyebrow flex justify-center md:justify-start">
            <Eyebrow>Digital &amp; AI Solutions Company</Eyebrow>
          </div>

          <h1 className="font-heading mt-5 text-[clamp(2.45rem,8vw,7.1rem)] font-medium uppercase leading-[0.92] tracking-[-0.04em] text-[#F5F8FF] sm:mt-7">
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">We build</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">
                what&apos;s{" "}
                <span className="text-[#36D6E7]">next.</span>
              </span>
            </span>
          </h1>

          <p className="hero-copy mx-auto mt-6 max-w-xl text-[15px] leading-[1.68] text-[#F5F8FF]/76 sm:mt-8 sm:text-[16px] md:mx-0 md:text-[18px]">
            Engineering premium digital experiences, intelligent automation and
            AI-powered solutions for ambitious businesses.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-center sm:gap-4 md:justify-start">
            <Link
              href="/#services"
              className="hero-cta group inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#36D6E7] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-all duration-300 hover:bg-[#F5F8FF] sm:px-7 sm:py-4 sm:text-[12px]"
            >
              Explore Our Capabilities
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>

            <Link
              href="/contact"
              className="hero-cta group inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#F5F8FF]/25 bg-[#071A35]/55 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] backdrop-blur-sm transition-all duration-300 hover:border-[#36D6E7] hover:bg-[#36D6E7]/10 sm:px-7 sm:py-4 sm:text-[12px]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4 text-[#36D6E7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom cinematic metadata rail */}
        <div className="hero-meta mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F5F8FF]/10 pt-5 text-center text-[10px] uppercase tracking-[0.18em] text-[#F5F8FF]/50 sm:mt-16 sm:flex-row sm:items-center sm:pt-6 sm:text-left sm:text-[11px] sm:tracking-[0.2em]">
          <p className="font-display">
            Experiences · Automation · AI Agents · Growth
          </p>
          <a
            href="#intro"
            className="inline-flex items-center gap-2 text-[#F5F8FF]/65 transition-colors hover:text-[#36D6E7]"
          >
            <span>Scroll to explore</span>
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#36D6E7]" />
          </a>
        </div>
      </div>
    </section>
  );
}
