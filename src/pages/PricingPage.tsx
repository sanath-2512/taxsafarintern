import { PricingSection } from '@/sections/PricingSection';
import { PageHero } from '@/sections/PageHero';
import { FAQSection } from '@/sections/FAQSection';

export function PricingPage() {
  return (
    <div className="pb-20">
      <PageHero
        title="Simple pricing, zero surprises"
        subtitle="Choose the plan that fits your business stage. All plans include 24/7 dashboard access and professional support."
        badge="Flexible Plans"
      />
      
      <div className="-mt-16">
        <PricingSection />
      </div>

      <FAQSection />
    </div>
  );
}
