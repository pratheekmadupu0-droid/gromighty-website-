import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "font-display inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#36D6E7]",
        className
      )}
    >
      <span className="inline-block h-px w-7 bg-[#36D6E7]" aria-hidden="true" />
      {children}
    </span>
  );
}
