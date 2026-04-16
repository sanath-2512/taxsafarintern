'use client';

import { Badge } from '@/components/ui/badge';
import { FileSearch, Upload, Settings2, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '@/constants';

const iconMap: Record<number, React.ComponentType<{ className?: string }>> = {
  1: FileSearch,
  2: Upload,
  3: Settings2,
  4: CheckCircle2,
};

export function ProcessSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 lg:py-32 bg-slate-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            Get compliant in{' '}
            <span className="text-gradient">4 simple steps</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our streamlined process ensures you get your compliance work done
            quickly and hassle-free.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line — Desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[12.5%] right-[12.5%] h-0.5">
            <div className="w-full h-full bg-gradient-to-r from-teal-200 via-teal-400 to-teal-600 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = iconMap[step.number] || CheckCircle2;
              return (
                <div
                  key={step.id}
                  className="relative flex flex-col items-center text-center animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Step Icon Container */}
                  <div className="relative mb-6">
                    <div className="w-[72px] h-[72px] rounded-2xl bg-white shadow-card border-2 border-teal-100 flex items-center justify-center relative z-10 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    {/* Step Badge */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-navy-900 text-white flex items-center justify-center font-bold text-xs shadow-md z-20">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-[240px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-2">Need help getting started?</p>
          <a
            href="/contact"
            className="text-teal-600 font-medium hover:text-teal-700 hover:underline inline-flex items-center gap-1 transition-colors"
          >
            Talk to our experts
            <CheckCircle2 className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
