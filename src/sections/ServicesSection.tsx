'use client';

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Receipt,
  Building2,
  Calculator,
  Lightbulb,
  Banknote,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES } from '@/constants';
import { formatCurrency } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  Receipt,
  Building2,
  Calculator,
  Lightbulb,
  Banknote,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            Everything you need to stay{' '}
            <span className="text-gradient">compliant</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From registration to filing, we've got you covered with end-to-end
            solutions to keep your business running smoothly.
          </p>
        </div>

        {/* Services Grid — 3 columns, 2 rows */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || FileText;
            return (
              <Card
                key={service.id}
                className="group border-slate-200 hover:border-teal-300 hover:shadow-card-hover transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-teal-100 transition-colors">
                    <Icon className="h-7 w-7 text-teal-600" />
                  </div>

                  {/* Content */}
                  <h3 className="text-h4 font-semibold text-navy-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-5 text-body-sm line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check className="h-4 w-4 text-teal-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  {service.price && (
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs text-slate-500 uppercase tracking-wider">From</span>
                      <span className="text-xl font-bold text-teal-600">
                        {formatCurrency(service.price)}
                      </span>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="px-8 pb-8 pt-0">
                  <Button
                    variant="outline"
                    className="w-full group/btn border-slate-200 hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700"
                    asChild
                  >
                    <Link to={service.href}>
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-navy-900 hover:bg-navy-800 text-white"
            asChild
          >
            <Link to="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
