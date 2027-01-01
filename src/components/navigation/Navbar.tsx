"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/cn";

export function GromightyMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/gromighty-mark.png"
      alt="GROMIGHTY Logo"
      width={38}
      height={38}
      priority
      className={cn("h-9 w-9 object-contain", className)}
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-[70] transition-all duration-500",
          scrolled
            ? "border-b border-[#F5F8FF]/10 bg-[#040F20]/82 py-4 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 md:px-12 lg:px-16">
          <Link
            href="/"
            className="group inline-flex min-w-0 items-center gap-2.5 focus-visible:outline-none sm:gap-3"
            aria-label="GROMIGHTY Home"
          >
            <GromightyMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9" />
            <span className="font-display truncate text-[13px] font-semibold tracking-[0.16em] text-[#F5F8FF] sm:text-[15px] sm:tracking-[0.22em]">
              {SITE.name}
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {SITE.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[12px] font-medium uppercase tracking-[0.14em] text-[#F5F8FF]/72 transition-colors duration-300 hover:text-[#F5F8FF]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#36D6E7] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 border border-[#36D6E7]/60 bg-[#36D6E7]/10 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF] transition-all duration-300 hover:border-[#36D6E7] hover:bg-[#36D6E7] hover:text-[#040F20]"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F8FF]/18 text-[#F5F8FF] transition-colors hover:border-[#36D6E7] hover:text-[#36D6E7] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#040F20] px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {SITE.navLinks.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-heading flex items-center justify-between border-b border-[#F5F8FF]/10 py-5 text-3xl font-medium tracking-[-0.02em] text-[#F5F8FF] transition-colors hover:text-[#36D6E7]"
                  >
                    <span>{item.label}</span>
                    <span className="font-display text-xs tracking-[0.2em] text-[#36D6E7]">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.35 }}
                className="mt-8"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#36D6E7] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#040F20]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </nav>

            <div className="space-y-2 border-t border-[#F5F8FF]/10 pt-6 text-xs text-[#F5F8FF]/55">
              <p className="font-display uppercase tracking-[0.18em] text-[#36D6E7]">
                {SITE.tagline}
              </p>
              <p>{SITE.contact.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
