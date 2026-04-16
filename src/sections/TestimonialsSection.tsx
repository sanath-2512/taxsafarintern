'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/constants';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-slate-50">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            Customer Stories
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
            Loved by{' '}
            <span className="text-gradient">business owners</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            See what our customers have to say about their experience with TaxSafar.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="border-slate-200 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 animate-fade-in bg-white"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-teal-200 mb-4" />

                {/* Rating */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
