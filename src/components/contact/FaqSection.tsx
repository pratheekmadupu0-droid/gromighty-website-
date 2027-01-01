"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="09 — FAQ"
                title="Direct answers before we build."
                description="Clear expectations on scoping, AI safety, automation integration, timelines, and long-term support."
              />
            </div>
          </div>

          <div className="divide-y divide-[#F5F8FF]/12 border-y border-[#F5F8FF]/12 lg:col-span-7">
            {SITE.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 text-left"
                  >
                    <h3 className="font-heading text-lg font-medium tracking-[-0.015em] text-[#F5F8FF] md:text-xl">
                      {faq.question}
                    </h3>
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#F5F8FF]/16 text-[#36D6E7]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pr-12 pt-4 text-[15px] leading-[1.72] text-[#F5F8FF]/68">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
