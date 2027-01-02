"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectType,
} from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

export function ProjectVisual({
  motif,
  badgeLabel,
}: {
  motif: PortfolioProject["visualMotif"];
  badgeLabel?: string;
}) {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-[#F5F8FF]/12 bg-[#040F20]">
      <div
        aria-hidden="true"
        className="hairline-grid absolute inset-0 opacity-45 transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="cyan-radial-glow absolute h-72 w-72 opacity-60 transition-transform duration-700 group-hover:scale-125"
      />

      {motif === "monolith" && (
        <svg viewBox="0 0 320 200" fill="none" className="relative z-10 h-44 w-72">
          <rect x="64" y="28" width="60" height="144" stroke="#36D6E7" strokeWidth="1.2" />
          <rect x="132" y="54" width="60" height="118" stroke="#F5F8FF" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="200" y="82" width="56" height="90" stroke="#36D6E7" strokeOpacity="0.65" strokeWidth="1" />
          <line x1="36" y1="172" x2="284" y2="172" stroke="#F5F8FF" strokeOpacity="0.25" />
        </svg>
      )}
      {motif === "wave" && (
        <svg viewBox="0 0 320 200" fill="none" className="relative z-10 h-44 w-72">
          <path d="M24 100C64 40 100 160 144 100C188 40 228 160 296 100" stroke="#36D6E7" strokeWidth="1.4" />
          <path d="M24 118C68 58 106 146 148 102C190 58 232 146 296 86" stroke="#F5F8FF" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="144" cy="100" r="6" fill="#36D6E7" />
        </svg>
      )}
      {motif === "grid" && (
        <svg viewBox="0 0 320 200" fill="none" className="relative z-10 h-44 w-72">
          <rect x="52" y="34" width="100" height="62" stroke="#36D6E7" strokeWidth="1.2" />
          <rect x="168" y="34" width="100" height="62" stroke="#F5F8FF" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="52" y="108" width="216" height="58" stroke="#36D6E7" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="242" cy="137" r="10" stroke="#36D6E7" strokeWidth="1.2" />
        </svg>
      )}
      {motif === "orbital" && (
        <svg viewBox="0 0 320 200" fill="none" className="relative z-10 h-44 w-72">
          <ellipse cx="160" cy="100" rx="108" ry="42" stroke="#36D6E7" strokeWidth="1.2" />
          <ellipse cx="160" cy="100" rx="108" ry="42" transform="rotate(28 160 100)" stroke="#F5F8FF" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="160" cy="100" r="18" stroke="#36D6E7" strokeWidth="1.2" />
          <circle cx="160" cy="100" r="5" fill="#36D6E7" />
        </svg>
      )}

      <span className="absolute left-4 top-4 border border-[#36D6E7]/35 bg-[#040F20]/85 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.18em] text-[#36D6E7]">
        {badgeLabel || "Blueprint"}
      </span>
    </div>
  );
}

const FILTERS: Array<{ id: "all" | ProjectType; label: string }> = [
  { id: "all", label: "All Showcases" },
  { id: "client", label: "Client Projects" },
  { id: "internal_demo", label: "Internal Demos" },
  { id: "concept", label: "Concept Architectures" },
];

export function SelectedWork() {
  const [filter, setFilter] = useState<"all" | ProjectType>("all");

  const filtered =
    filter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.type === filter);

  return (
    <section
      id="work"
      className="relative border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="07 — Architecture & Demos"
            title="Transparent distinction. Zero fabricated work."
            description="We clearly separate completed client projects, internal product demonstrations, and concept architectures — never presenting placeholder concepts as finished client case studies."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 border-b border-[#36D6E7] pb-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF] transition-colors hover:text-[#36D6E7]"
          >
            View Showcase Index
            <ArrowUpRight className="h-4 w-4 text-[#36D6E7]" />
          </Link>
        </div>

        {/* Category distinction filter */}
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "min-h-[40px] border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors",
                  active
                    ? "border-[#36D6E7] bg-[#36D6E7] text-[#040F20]"
                    : "border-[#F5F8FF]/14 bg-[#071A35]/40 text-[#F5F8FF]/68 hover:border-[#36D6E7]/50 hover:text-[#F5F8FF]"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 border border-[#F5F8FF]/12 bg-[#071A35]/45 p-10 text-center md:p-14">
            <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
              Completed Client Projects
            </p>
            <h3 className="font-heading mt-3 text-2xl font-medium text-[#F5F8FF]">
              Public client case studies coming soon.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-[1.7] text-[#F5F8FF]/64">
              GROMIGHTY only publishes verified client engagements with written
              permission and authentic screenshots. In the meantime, explore our
              internal demos and concept architectures or request a private
              walkthrough.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#36D6E7] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] hover:bg-[#F5F8FF]"
            >
              Request a Walkthrough
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-14">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block"
              >
                <ProjectVisual
                  motif={project.visualMotif}
                  badgeLabel={project.typeLabel}
                />
                <div className="mt-6 flex items-start justify-between gap-6 border-b border-[#F5F8FF]/10 pb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
                      <span className="font-display text-[#36D6E7]">
                        {project.index}
                      </span>
                      <span className="text-[#F5F8FF]/45">·</span>
                      <span className="text-[#F5F8FF]/62">{project.sector}</span>
                      <span className="text-[#F5F8FF]/45">·</span>
                      <span className="text-[#36D6E7]/85">
                        {project.typeLabel}
                      </span>
                    </div>
                    <h3 className="font-heading mt-3 text-2xl font-medium tracking-[-0.02em] text-[#F5F8FF] transition-colors group-hover:text-[#36D6E7]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#F5F8FF]/60">
                      {project.summary}
                    </p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#F5F8FF]/40">
                      {project.statusLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#F5F8FF]/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#36D6E7]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
