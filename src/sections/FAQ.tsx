'use client';

import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQS } from '@/constants';

export function FAQ() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Header */}
          <div className="lg:sticky lg:top-32">
            <Badge variant="secondary" className="bg-primary-50 text-primary-700 mb-4">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-h2 font-bold text-gray-900 mb-4">
              Frequently Asked{' '}
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Got questions? We've got answers. If you can't find what you're looking for, 
              feel free to contact our support team.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 hover:underline"
            >
              Contact Support
            </a>
          </div>

          {/* Right - Accordion */}
          <div className="animate-fade-in">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-gray-100"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-gray-900 hover:text-primary-600 py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
