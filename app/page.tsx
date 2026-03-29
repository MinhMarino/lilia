import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { AIVideoHero } from "@/components/ai-video-hero";
import { ExamOpsFeatures } from "@/components/exam-ops-features";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <main className="min-h-dvh">
      <HeroSection />
      <FeaturesSection />
      <AIVideoHero />
      <ExamOpsFeatures />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
