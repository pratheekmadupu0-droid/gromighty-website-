import { Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EnquiryForm } from "./EnquiryForm";

interface ContactSectionProps {
  defaultService?: string;
  defaultServices?: string[];
  defaultPackage?: string;
}

export function ContactSection({
  defaultService,
  defaultServices,
  defaultPackage,
}: ContactSectionProps) {
  const initialServices =
    defaultServices && defaultServices.length > 0
      ? defaultServices
      : defaultService
        ? [defaultService]
        : undefined;
  return (
    <section
      id="contact"
      className="relative border-t border-[#F5F8FF]/8 bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>10 — Start a Project</Eyebrow>
            <h2 className="font-heading mt-6 text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-[#F5F8FF]">
              Let&apos;s create something that moves business forward.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.72] text-[#F5F8FF]/68">
              Share your objectives, current workflows, and desired capabilities.
              We will review your requirements and follow up to arrange a
              focused discovery conversation.
            </p>

            <div className="mt-10 space-y-4 border-t border-[#F5F8FF]/12 pt-8">
              <a
                href={`mailto:${SITE.contact.email}`}
                className="group flex items-center justify-between border border-[#F5F8FF]/12 bg-[#040F20]/50 p-5 transition-colors hover:border-[#36D6E7]/60"
              >
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-[#36D6E7]" />
                  <div>
                    <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#F5F8FF]/48">
                      Email Contact
                    </p>
                    <p className="mt-1 text-[14px] text-[#F5F8FF]">
                      {SITE.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#F5F8FF]/40 group-hover:text-[#36D6E7]" />
              </a>

              <a
                href={SITE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#F5F8FF]/12 bg-[#040F20]/50 p-5 transition-colors hover:border-[#36D6E7]/60"
              >
                <div className="flex items-center gap-4">
                  <MessageSquare className="h-5 w-5 text-[#36D6E7]" />
                  <div>
                    <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#F5F8FF]/48">
                      WhatsApp Contact
                    </p>
                    <p className="mt-1 text-[14px] text-[#F5F8FF]">
                      Start a WhatsApp Conversation
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#F5F8FF]/40 group-hover:text-[#36D6E7]" />
              </a>
            </div>

            <p className="mt-6 text-[12px] leading-[1.6] text-[#F5F8FF]/45">
              Direct WhatsApp: <span className="text-[#36D6E7]/85">{SITE.contact.phoneDisplay}</span>.
              To enable automated email delivery from the form, set{" "}
              <code className="text-[#36D6E7]/85">RESEND_API_KEY</code> in your
              environment configuration.
            </p>
          </div>

          <div className="border border-[#F5F8FF]/12 bg-[#040F20]/45 p-7 md:p-10 lg:col-span-7">
            <EnquiryForm
              defaultServices={initialServices}
              defaultPackage={defaultPackage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
