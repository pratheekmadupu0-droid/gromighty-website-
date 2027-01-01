import { TECH_CAPABILITIES } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TechCapabilities() {
  return (
    <section
      id="capabilities"
      className="relative border-t border-[#F5F8FF]/8 bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="06 — Technology & Capabilities"
          title="Modern architecture chosen for longevity."
          description="We select proven technologies and integration patterns aligned with your operational goals — prioritising speed, security, and maintainability."
        />

        <div className="mt-16 grid gap-px border border-[#F5F8FF]/10 bg-[#F5F8FF]/10 md:grid-cols-2 lg:grid-cols-3">
          {TECH_CAPABILITIES.map((group) => (
            <div
              key={group.index}
              className="group flex flex-col justify-between bg-[#071A35] p-8 transition-colors duration-300 hover:bg-[#0B2347] md:p-9"
            >
              <div>
                <span className="font-display text-xs tracking-[0.2em] text-[#36D6E7]">
                  {group.index}
                </span>
                <h3 className="font-heading mt-4 text-lg font-medium uppercase tracking-[-0.01em] text-[#F5F8FF]">
                  {group.category}
                </h3>
              </div>
              <ul className="mt-8 space-y-2.5 border-t border-[#F5F8FF]/10 pt-5 text-[14px] text-[#F5F8FF]/68">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-[#36D6E7]/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
