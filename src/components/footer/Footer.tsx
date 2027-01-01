"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICE_CATEGORIES } from "@/data/services";

export function Footer() {
  const [year, setYear] = useState(2027);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#F5F8FF]/10 bg-[#040F20] pb-12 pt-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/gromighty-logo.png"
                alt="GROMIGHTY — Online Agency Services"
                width={156}
                height={184}
                className="h-auto w-32 object-contain md:w-36"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#F5F8FF]/58">
              Digital experiences, intelligent business automation, custom CRM,
              AI agents, AI voice solutions, and responsible digital growth.
            </p>
            <p className="font-display mt-6 text-[10px] uppercase tracking-[0.22em] text-[#36D6E7]">
              {SITE.contact.availability}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
              Capabilities
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F5F8FF]/66">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="transition-colors hover:text-[#F5F8FF]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F5F8FF]/66">
              <li>
                <Link href="/packages" className="hover:text-[#F5F8FF]">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#F5F8FF]">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-[#F5F8FF]">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5F8FF]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
              Connect
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F5F8FF]/66">
              <li>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="hover:text-[#F5F8FF]"
                >
                  {SITE.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F8FF]"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="text-[#F5F8FF]/45">{SITE.contact.location}</li>
            </ul>
          </div>
        </div>

        {/* Giant editorial wordmark */}
        <div
          aria-hidden="true"
          className="mt-16 select-none overflow-hidden border-t border-[#F5F8FF]/8 pt-8"
        >
          <p className="font-heading text-center text-[clamp(3.6rem,15vw,13rem)] font-semibold uppercase leading-[0.82] tracking-[-0.05em] text-[#F5F8FF]/[0.055]">
            GROMIGHTY
          </p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#F5F8FF]/10 pt-6 text-[12px] text-[#F5F8FF]/46 sm:flex-row sm:items-center">
          <p>© {year} GROMIGHTY. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#F5F8FF]/68 transition-colors hover:text-[#36D6E7]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 text-[#36D6E7]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
