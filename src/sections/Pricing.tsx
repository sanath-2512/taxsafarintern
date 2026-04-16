'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '@/constants';
import { formatCurrency } from '@/lib/utils';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="secondary" className="bg-primary-50 text-primary-700 mb-4">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-h2 font-bold text-gray-900 mb-4">
            Simple, Transparent{' '}
            <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose the plan that fits your business needs. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
          />
          <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
            Annual
          </span>
          {isAnnual && (
            <Badge variant="secondary" className="bg-green-50 text-green-700">
              Save 20%
            </Badge>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <Card
              key={tier.id}
              className={`relative border-gray-100 animate-fade-in ${
                tier.highlighted
                  ? 'border-primary-500 shadow-xl scale-105 z-10'
                  : 'hover:border-gray-200 hover:shadow-md'
              } transition-all duration-300`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary-500 text-white px-3 py-1">
                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <h3 className="text-xl font-semibold text-gray-900">{tier.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{tier.description}</p>
              </CardHeader>

              <CardContent className="pb-4">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatCurrency(isAnnual ? tier.price * 0.8 : tier.price)}
                  </span>
                  <span className="text-gray-500">/{tier.period}</span>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`h-5 w-5 flex-shrink-0 ${
                        tier.highlighted ? 'text-primary-500' : 'text-gray-400'
                      }`} />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={`w-full ${
                    tier.highlighted
                      ? 'bg-primary-500 hover:bg-primary-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                  asChild
                >
                  <a href="/register">{tier.cta}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Trust Note */}
        <p className="text-center text-sm text-gray-500 mt-12">
          All plans include 24/7 customer support and secure document storage.
        </p>
      </div>
    </section>
  );
}
