import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { PackagesSection } from "@/components/packages/PackagesSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Solution Packages",
  description:
    "Explore GROMIGHTY's four tailored business solution packages — Digital Presence, Business Growth, Intelligent Business, and Complete Digital Transformation.",
};

export default function PackagesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <PackagesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
