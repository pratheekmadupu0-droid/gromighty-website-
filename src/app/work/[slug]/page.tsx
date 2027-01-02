import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectVisual } from "@/components/portfolio/SelectedWork";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="bg-[#071A35] pt-36">
        <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 lg:px-16">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F8FF]/60 hover:text-[#36D6E7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Portfolio Index
          </Link>

          <div className="mt-8">
            <Eyebrow>
              Case Study Slot {project.index} · {project.sector}
            </Eyebrow>
            <h1 className="font-heading mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.8rem)] font-medium uppercase leading-[0.96] tracking-[-0.035em] text-[#F5F8FF]">
              {project.title}
            </h1>
            <p className="mt-4 font-display text-[11px] uppercase tracking-[0.18em] text-[#36D6E7]">
              {project.statusLabel}
            </p>
          </div>

          <div className="mt-12">
            <ProjectVisual
              motif={project.visualMotif}
              badgeLabel={project.typeLabel}
            />
          </div>

          <div className="mt-14 grid gap-12 border-t border-[#F5F8FF]/12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-medium text-[#F5F8FF]">
                Template Overview
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#F5F8FF]/70">
                {project.overview}
              </p>

              <h3 className="font-heading mt-10 text-xl font-medium text-[#F5F8FF]">
                Representative Scope Architecture
              </h3>
              <ul className="mt-5 space-y-3 text-[15px] text-[#F5F8FF]/78">
                {project.scopePlanned.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#36D6E7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="border border-[#F5F8FF]/12 bg-[#040F20]/55 p-8 lg:col-span-5">
              <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
                Deliverable Structure
              </p>
              <ul className="mt-5 space-y-3 border-b border-[#F5F8FF]/10 pb-6 text-[14px] text-[#F5F8FF]/80">
                {project.deliverablesTemplate.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-[#36D6E7] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#040F20] hover:bg-[#F5F8FF]"
              >
                Discuss a Similar Solution
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
