import { WHY_PILLARS } from "@/data/process";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyGromighty() {
  return (
    <section
      id="why"
      className="relative border-t border-[#F5F8FF]/8 bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="08 — Why GROMIGHTY"
          title="Precision, clarity, and connected execution."
          description="We work as a long-term technology partner for businesses that value clean engineering over noisy hype."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {WHY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col border-t border-[#36D6E7]/45 pt-6"
            >
              <span className="font-display text-xs tracking-[0.2em] text-[#36D6E7]">
                {pillar.number}
              </span>
              <h3 className="font-heading mt-4 text-xl font-medium uppercase tracking-[-0.02em] text-[#F5F8FF]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.72] text-[#F5F8FF]/66">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Industries served */}
        <div className="mt-20 border-t border-[#F5F8FF]/10 pt-10">
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#36D6E7]">
            Industries We Support
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {SITE.industries
              .filter((ind) => ind !== "Other")
              .map((industry) => (
                <span
                  key={industry}
                  className="border border-[#F5F8FF]/14 bg-[#040F20]/45 px-4 py-2 text-[12px] tracking-[0.06em] text-[#F5F8FF]/78"
                >
                  {industry}
                </span>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
