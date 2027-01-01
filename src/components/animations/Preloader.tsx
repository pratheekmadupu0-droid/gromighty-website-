"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }

    // Play once per browser tab session so internal navigation stays instant
    try {
      if (window.sessionStorage.getItem("gromighty_loaded") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }

    document.body.style.overflow = "hidden";

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve for the percentage counter
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem("gromighty_loaded", "1");
        } catch {
          // Ignore storage errors
        }
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading GROMIGHTY"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#040F20] px-6"
        >
          {/* Ambient cyan radial light */}
          <div
            aria-hidden="true"
            className="cyan-radial-glow pointer-events-none absolute h-[420px] w-[420px] opacity-70"
          />

          <div className="relative z-10 flex w-full max-w-xs flex-col items-center">
            {/* Official logo mark with subtle pulse ring */}
            <div className="relative flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [0.92, 1.18, 0.92], opacity: [0.35, 0.08, 0.35] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-28 w-28 rounded-full border border-[#36D6E7]/50"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/images/gromighty-mark.png"
                  alt="GROMIGHTY"
                  width={84}
                  height={84}
                  priority
                  className="h-20 w-20 object-contain"
                />
              </motion.div>
            </div>

            {/* Wordmark */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="font-display mt-6 text-[16px] font-semibold uppercase tracking-[0.3em] text-[#F5F8FF]"
            >
              GROMIGHTY
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#36D6E7]/85"
            >
              Digital &amp; AI Solutions
            </motion.p>

            {/* Progress bar & percentage counter */}
            <div className="mt-8 w-full">
              <div className="h-[2px] w-full overflow-hidden bg-[#F5F8FF]/12">
                <div
                  className="h-full bg-[#36D6E7] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-display text-[11px] uppercase tracking-[0.2em] text-[#F5F8FF]/55">
                <span>Initialising</span>
                <span className="tabular-nums text-[#36D6E7]">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
