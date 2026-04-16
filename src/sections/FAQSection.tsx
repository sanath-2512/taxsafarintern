'use client';

import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQS } from '@/constants';

export function FAQSection() {
  return (
    <section id="faq" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Header */}
          <div className="lg:sticky lg:top-32">
            <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 mb-4">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Frequently asked{' '}
              <span className="text-gradient">questions</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Got questions? We've got answers. If you can't find what you're looking for,
              feel free to contact our support team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 hover:underline transition-colors"
            >
              Contact Support →
            </Link>
          </div>

          {/* Right — Accordion */}
          <div className="animate-fade-in">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-slate-100"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-navy-900 hover:text-teal-600 py-5 transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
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
