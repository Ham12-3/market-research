import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { HeroSection } from "@/components/marketing/HeroSection";
import { ValuePillarsSection } from "@/components/marketing/ValuePillarsSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { UseCasesSection } from "@/components/marketing/UseCasesSection";

export default function Home() {
  return (
    <MarketingLayout>
      <HeroSection
        title="Institutional-Grade Market Intelligence"
        subtitle="Premium AI market research and commercial due diligence platform for investors and PE firms."
        primaryCta={{ label: "Get Started", href: "/contact" }}
        secondaryCta={{ label: "View Platform", href: "/app" }}
      />
      <ValuePillarsSection />
      <HowItWorksSection />
      <UseCasesSection />
    </MarketingLayout>
  );
}
