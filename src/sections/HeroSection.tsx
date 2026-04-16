'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  TrendingUp,
  Shield,
  Sparkles,
} from 'lucide-react';
import { HERO_STATS } from '@/constants';

function AnimatedCounter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const numericTarget = parseFloat(target);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = Date.now();
          const isDecimal = target.includes('.');

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);

            if (isDecimal) {
              setCount(parseFloat((eased * numericTarget).toFixed(1)));
            } else {
              setCount(Math.floor(eased * numericTarget));
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericTarget, target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-bold text-navy-900">
      {count}
      <span className="text-teal-500">{suffix}</span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/20 rounded-full blur-3xl" />
        {/* Floating shapes */}
        <div className="absolute top-32 right-[20%] w-6 h-6 bg-teal-400/20 rounded-full animate-float" />
        <div className="absolute top-64 left-[15%] w-4 h-4 bg-navy-400/10 rounded-lg rotate-45 animate-float animation-delay-200" />
        <div className="absolute bottom-32 right-[30%] w-5 h-5 bg-teal-300/25 rounded-full animate-float animation-delay-400" />
      </div>

      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Eyebrow Badge */}
            <div className="animate-fade-in">
              <Badge
                variant="secondary"
                className="bg-teal-50 text-teal-700 hover:bg-teal-100 px-4 py-1.5 text-sm font-medium border border-teal-200"
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5 text-teal-500" />
                Trusted by 10,000+ Businesses
              </Badge>
            </div>

            {/* Headline */}
            <div className="space-y-5 animate-fade-in animation-delay-100">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-navy-900 leading-[1.1] tracking-tight">
                Tax compliance,{' '}
                <span className="text-gradient">simplified</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-xl leading-relaxed">
                From GST filing to company registration — handle all your business
                compliance in one secure platform. Expert CAs, transparent pricing,
                zero hassle.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-200">
              <Button
                size="lg"
                className="h-14 px-8 bg-navy-900 hover:bg-navy-800 text-white text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                asChild
              >
                <Link to="/register">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 border-navy-900 text-navy-900 hover:bg-navy-50 text-base font-semibold"
                asChild
              >
                <Link to="/contact">Talk to an Expert</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 animate-fade-in animation-delay-300">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-teal-500" />
                No credit card required
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-teal-500" />
                Setup in 5 minutes
              </div>
            </div>

            {/* Social Proof Row */}
            <div className="flex items-center gap-6 pt-2 animate-fade-in animation-delay-400">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['bg-teal-500', 'bg-navy-600', 'bg-sky-500', 'bg-emerald-500'].map((color, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-medium`}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-slate-600">
                  <span className="font-semibold text-navy-900">50+</span> Expert CAs
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 text-sm font-medium text-navy-900">4.9</span>
                <span className="text-sm text-slate-500">(2,000+ reviews)</span>
              </div>
            </div>
          </div>

          {/* Right Content — Stats Cards */}
          <div className="relative lg:pl-8">
            <div className="grid grid-cols-2 gap-4">
              {HERO_STATS.map((stat, index) => {
                const icons = [Users, CheckCircle, Star, TrendingUp];
                const Icon = icons[index] || CheckCircle;
                return (
                  <div
                    key={stat.id}
                    className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-slate-100 transition-all duration-300 hover:-translate-y-1 animate-fade-in ${
                      index % 2 === 1 ? 'mt-8' : ''
                    }`}
                    style={{ animationDelay: `${(index + 2) * 100}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-teal-600" />
                      </div>
                    </div>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl border border-slate-100 animate-fade-in animation-delay-600 hidden lg:flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <div className="font-semibold text-navy-900 text-sm">ITR Filed Successfully</div>
                <div className="text-xs text-slate-500">Just now by Rahul S.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
