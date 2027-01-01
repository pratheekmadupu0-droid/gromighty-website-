import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICE_CATEGORIES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore GROMIGHTY's four core disciplines: Digital Experiences, Intelligent Automation, AI Communication & CRM, and Digital Growth Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#071A35] pt-36">
        <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 lg:px-16">
          <Eyebrow>GROMIGHTY Capabilities</Eyebrow>
          <h1 className="font-heading mt-6 max-w-4xl text-[clamp(2.6rem,6vw,5.4rem)] font-medium uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F8FF]">
            Services engineered as one connected system.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-[#F5F8FF]/68">
            From flagship websites and mobile applications to intelligent
            automation, custom CRM, AI voice agents, and technical SEO — select
            a category to explore scope in detail.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/services/${category.slug}`}
                className="group flex flex-col justify-between border border-[#F5F8FF]/12 bg-[#040F20]/55 p-8 transition-colors hover:border-[#36D6E7]/65 hover:bg-[#0B2347] md:p-10"
              >
                <div>
                  <span className="font-display text-xs tracking-[0.22em] text-[#36D6E7]">
                    CATEGORY {category.number}
                  </span>
                  <h2 className="font-heading mt-4 text-3xl font-medium uppercase tracking-[-0.025em] text-[#F5F8FF]">
                    {category.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#F5F8FF]/66">
                    {category.summary}
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-[#F5F8FF]/10 pt-5 text-[14px] text-[#F5F8FF]/78">
                    {category.services.map((s) => (
                      <li key={s.id} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-[#36D6E7]" />
                        <span>{s.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#36D6E7]">
                  Explore Category
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
