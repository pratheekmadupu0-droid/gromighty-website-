import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICE_CATEGORIES } from "@/data/services";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Service Category" };
  return {
    title: category.title,
    description: category.summary,
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <Navbar />
      <main className="bg-[#071A35] pt-36">
        <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 lg:px-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F8FF]/60 transition-colors hover:text-[#36D6E7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-8">
            <Eyebrow>Category {category.number}</Eyebrow>
            <h1 className="font-heading mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.4rem)] font-medium uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F8FF]">
              {category.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.72] text-[#F5F8FF]/72">
              {category.summary}
            </p>
          </div>

          <div className="mt-14 grid gap-12 border-t border-[#F5F8FF]/12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
                Approach
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#F5F8FF]/72">
                {category.philosophy}
              </p>

              <h3 className="font-display mt-10 text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
                Ideal For
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#F5F8FF]/78">
                {category.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#36D6E7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?service=${encodeURIComponent(category.title)}`}
                className="mt-10 inline-flex w-full items-center justify-center gap-2 bg-[#36D6E7] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
              >
                Request a Proposal
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#F5F8FF]/10 border-b border-[#F5F8FF]/10 lg:col-span-8">
              {category.services.map((service, idx) => (
                <article key={service.id} className="py-7 first:pt-0">
                  <div className="flex items-start gap-5">
                    <span className="font-display mt-1 text-xs tracking-[0.18em] text-[#36D6E7]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#F5F8FF]">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-[#F5F8FF]/74">
                        {service.shortDescription}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.7] text-[#F5F8FF]/58">
                        {service.details}
                      </p>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36D6E7] hover:text-[#F5F8FF]"
                      >
                        Enquire About This
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
