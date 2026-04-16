import { PageHero } from '@/sections/PageHero';
import { ServicesSection } from '@/sections/ServicesSection';
import { CTASection } from '@/sections/CTASection';

export function ServicesPage() {
  return (
    <div className="pb-20">
      <PageHero
        title="Comprehensive Tax & Compliance Solutions"
        subtitle="From startup incorporation to monthly GST filings, we provide the financial infrastructure your business needs to grow securely."
        badge="Full Service Suite"
      />
      
      <div className="-mt-16 bg-white overflow-hidden">
        <ServicesSection />
      </div>

      <CTASection />
    </div>
  );
}
