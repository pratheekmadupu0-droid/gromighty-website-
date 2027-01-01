import { Navbar } from "@/components/navigation/Navbar";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { BrandIntro } from "@/components/services/BrandIntro";
import { InteractiveServices3D } from "@/components/services/InteractiveServices3D";
import { CapabilityConstellation } from "@/components/three/CapabilityConstellation";
import { InteractiveSolutionBuilder } from "@/components/services/InteractiveSolutionBuilder";
import { ServicesOverview } from "@/components/services/ServicesOverview";
import { DetailedServices } from "@/components/services/DetailedServices";
import { PackagesSection } from "@/components/packages/PackagesSection";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { TechCapabilities } from "@/components/process/TechCapabilities";
import { SelectedWork } from "@/components/portfolio/SelectedWork";
import { WhyGromighty } from "@/components/process/WhyGromighty";
import { FaqSection } from "@/components/contact/FaqSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <CinematicHero />
        <BrandIntro />
        <InteractiveServices3D />
        <CapabilityConstellation />
        <InteractiveSolutionBuilder />
        <ServicesOverview />
        <DetailedServices />
        <PackagesSection />
        <ProcessTimeline />
        <TechCapabilities />
        <SelectedWork />
        <WhyGromighty />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
