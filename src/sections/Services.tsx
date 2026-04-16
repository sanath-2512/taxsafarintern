'use client';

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
  Check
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

export function Services() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="bg-primary-50 text-primary-700 mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-h2 font-bold text-gray-900 mb-4">
            Everything You Need for{' '}
            <span className="text-gradient">Business Compliance</span>
          </h2>
          <p className="text-lg text-gray-600">
            From tax filing to company registration, we provide end-to-end solutions 
            to keep your business compliant and growing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || FileText;
            return (
              <Card
                key={service.id}
                className="group border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary-100 transition-colors">
                    <Icon className="h-7 w-7 text-primary-600" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-5">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="h-4 w-4 text-primary-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  {service.price && (
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-gray-900">
                        {formatCurrency(service.price)}
                      </span>
                      <span className="text-sm text-gray-500">/service</span>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="px-6 pb-6 pt-0">
                  <Button
                    variant="outline"
                    className="w-full group/btn border-gray-200 hover:border-primary-500 hover:bg-primary-50"
                    asChild
                  >
                    <a href={service.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary-500 hover:bg-primary-600 text-white" asChild>
            <a href="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
