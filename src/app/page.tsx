import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgitateSection from "@/components/AgitateSection";
import ThesisSection from "@/components/ThesisSection";
import SolutionSection from "@/components/SolutionSection";
import StakesSection from "@/components/StakesSection";
import CTABandSection from "@/components/CTABandSection";
import TrustedBy from "@/components/TrustedBy";
import StepsSection from "@/components/StepsSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import ResultSection from "@/components/ResultSection";
import OffersSection from "@/components/OffersSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AgitateSection />
      <ThesisSection />
      <SolutionSection />
      <StakesSection />
      <CTABandSection />
      <TrustedBy />
      <StepsSection />
      <IntegrationsSection />
      <ResultSection />
      <OffersSection />
      <Footer />
    </div>
  );
}
