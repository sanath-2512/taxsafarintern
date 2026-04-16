'use client';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '@/constants';
import { formatCurrency } from '@/lib/utils';

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            Simple, transparent{' '}
            <span className="text-gradient">pricing</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            No hidden fees. No surprises. Choose the plan that fits your business.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-navy-900' : 'text-slate-500'}`}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
          />
          <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-navy-900' : 'text-slate-500'}`}>
            Annual
          </span>
          {isAnnual && (
            <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200">
              Save 20%
            </Badge>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <Card
              key={tier.id}
              className={`relative animate-fade-in transition-all duration-300 ${
                tier.highlighted
                  ? 'border-teal-500 shadow-xl scale-[1.02] z-10 bg-white'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-md bg-white'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-1 shadow-md">
                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-4 pt-8">
                <h3 className="text-xl font-semibold text-navy-900">{tier.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{tier.description}</p>
              </CardHeader>

              <CardContent className="pb-4">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-navy-900">
                    {formatCurrency(isAnnual ? tier.price * 0.8 : tier.price)}
                  </span>
                  <span className="text-slate-500">/{tier.period}</span>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                        tier.highlighted ? 'text-teal-500' : 'text-slate-400'
                      }`} />
                      <span className="text-sm text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-2 pb-8">
                <Button
                  className={`w-full h-12 font-semibold ${
                    tier.highlighted
                      ? 'bg-navy-900 hover:bg-navy-800 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-navy-900'
                  }`}
                  asChild
                >
                  <Link to="/register">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Trust Note */}
        <p className="text-center text-sm text-slate-500 mt-12">
          All plans include secure document storage and 24/7 access to your compliance dashboard.
        </p>
      </div>
    </section>
  );
}
