import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Request a custom proposal or consultation with GROMIGHTY for websites, web and mobile apps, business automation, CRM, AI agents, AI voice, and digital growth.",
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; services?: string; package?: string }>;
}) {
  const params = await searchParams;
  const parsedServices = params.services
    ? params.services
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : params.service
      ? [params.service]
      : undefined;

  return (
    <ContactSection
      defaultServices={parsedServices}
      defaultPackage={params.package}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; services?: string; package?: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#071A35] pt-20">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1440px] px-6 py-32 text-sm text-[#F5F8FF]/60 md:px-12 lg:px-16">
              Loading enquiry form...
            </div>
          }
        >
          <ContactContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
