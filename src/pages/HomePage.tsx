import { HeroSection } from '@/sections/HeroSection';
import { LogoCloudSection } from '@/sections/LogoCloudSection';
import { StatsSection } from '@/sections/StatsSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { ProcessSection } from '@/sections/ProcessSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { PricingSection } from '@/sections/PricingSection';
import { FAQSection } from '@/sections/FAQSection';
import { CTASection } from '@/sections/CTASection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCloudSection />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
