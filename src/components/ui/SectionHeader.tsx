import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Eyebrow className={cn(align === "center" && "justify-center")}>
        {eyebrow}
      </Eyebrow>
      <h2 className="font-heading mt-5 text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#F5F8FF]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-[#F5F8FF]/68 md:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
