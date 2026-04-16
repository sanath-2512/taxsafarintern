'use client';

import { Badge } from '@/components/ui/badge';
import { UserPlus, MousePointer, Upload, CheckCircle } from 'lucide-react';
import { PROCESS_STEPS } from '@/constants';

const iconMap: Record<number, React.ComponentType<{ className?: string }>> = {
  1: UserPlus,
  2: MousePointer,
  3: Upload,
  4: CheckCircle,
};

export function Process() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="bg-primary-50 text-primary-700 mb-4">
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-h2 font-bold text-gray-900 mb-4">
            Get Started in{' '}
            <span className="text-gradient">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-gray-600">
            Our streamlined process ensures you get your compliance work done 
            quickly and hassle-free.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-600" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = iconMap[step.number] || CheckCircle;
              return (
                <div
                  key={step.id}
                  className="relative flex flex-col items-center text-center animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Step Number & Icon */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-white shadow-lg border-2 border-primary-100 flex items-center justify-center relative z-10">
                      <Icon className="h-8 w-8 text-primary-600" />
                    </div>
                    {/* Step Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold text-sm shadow-md">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-2">Need help getting started?</p>
          <a 
            href="/contact" 
            className="text-primary-600 font-medium hover:text-primary-700 hover:underline inline-flex items-center gap-1"
          >
            Talk to our experts
            <CheckCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
