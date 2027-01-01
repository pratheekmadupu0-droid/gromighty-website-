import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SelectedWork } from "@/components/portfolio/SelectedWork";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Structured GROMIGHTY portfolio slots prepared for verified client case studies across real estate, healthcare clinics, ecommerce, and education.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <SelectedWork />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
