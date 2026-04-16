'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Search, TrendingUp, Users, Star, CheckCircle } from 'lucide-react';
import { HERO_STATS } from '@/constants';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-100 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary-50 text-primary-700 hover:bg-primary-100 px-3 py-1">
                <Star className="h-3.5 w-3.5 mr-1 fill-primary-500 text-primary-500" />
                Trusted by 10,000+ Businesses
              </Badge>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Simplify Your{' '}
                <span className="text-gradient">Tax & Compliance</span>{' '}
                Journey
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed">
                From ITR filing to company registration, our expert CAs handle all your 
                business compliance needs with precision and care.
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search services (e.g., ITR filing, GST...)"
                  className="pl-12 h-14 text-base border-gray-200 focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
              <Button size="lg" className="h-14 px-8 bg-primary-500 hover:bg-primary-600 text-white">
                Search
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-gray-500">Popular:</span>
              {['ITR Filing', 'GST Registration', 'Company Registration', 'Virtual Accounting'].map((item) => (
                <a
                  key={item}
                  href={`/services/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'].map((color, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-medium`}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">50+</span> Expert CAs
                </span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 text-sm font-medium text-gray-900">4.9</span>
                <span className="text-sm text-gray-500">(2,000+ reviews)</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="relative lg:pl-8">
            <div className="grid grid-cols-2 gap-4">
              {HERO_STATS.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 animate-fade-in ${
                    index % 2 === 1 ? 'mt-8' : ''
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                      {index === 0 && <Users className="h-5 w-5 text-primary-600" />}
                      {index === 1 && <CheckCircle className="h-5 w-5 text-primary-600" />}
                      {index === 2 && <Star className="h-5 w-5 text-primary-600" />}
                      {index === 3 && <TrendingUp className="h-5 w-5 text-primary-600" />}
                    </div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900">
                    {stat.value}
                    <span className="text-primary-500">{stat.suffix}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl border border-gray-100 animate-fade-in animation-delay-400 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">ITR Filed</div>
                  <div className="text-sm text-gray-500">Just now by Rahul S.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
