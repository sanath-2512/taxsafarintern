'use client';

import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  className?: string;
  centered?: boolean;
}

export function PageHero({ title, subtitle, badge, className, centered = true }: PageHeroProps) {
  return (
    <section className={cn(
      "relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-20 gradient-hero",
      className
    )}>
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-teal-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-10 w-72 h-72 bg-navy-100/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "max-w-3xl",
          centered ? "text-center mx-auto" : "text-left"
        )}>
          {badge && (
            <div className="animate-fade-in mb-6">
              <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 px-4 py-1.5 text-sm">
                <Sparkles className="h-3.5 w-3.5 mr-1.5 text-teal-500" />
                {badge}
              </Badge>
            </div>
          )}
          
          <h1 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-6 leading-tight animate-fade-in animation-delay-100">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed animate-fade-in animation-delay-200">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
