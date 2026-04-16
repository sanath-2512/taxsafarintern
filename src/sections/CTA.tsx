'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary-500 to-primary-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-h2 font-bold text-white mb-4">
            Ready to Simplify Your Compliance?
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            Join thousands of businesses that trust TaxSafar for their tax and compliance needs. 
            Get started today and experience the difference.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100 h-14 px-8"
              asChild
            >
              <a href="/register">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 h-14 px-8"
              asChild
            >
              <a href="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Talk to an Expert
              </a>
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-100">
            <a
              href="tel:+919784818899"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              +91 97848 18899
            </a>
            <span className="hidden sm:inline">|</span>
            <a
              href="mailto:support@taxsafar.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              support@taxsafar.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
