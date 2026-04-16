'use client';

import { useEffect, useRef, useState } from 'react';
interface StatItemProps {
  value: string;
  label: string;
  suffix?: string;
}

function StatItem({ value, label, suffix = '' }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const numericVal = parseFloat(value.replace(/,/g, ''));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = Date.now();
          const isDecimal = value.includes('.');

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            if (isDecimal) {
              setCount(parseFloat((eased * numericVal).toFixed(1)));
            } else {
              setCount(Math.floor(eased * numericVal));
            }

            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericVal, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
        {value.includes('.') ? count.toFixed(1) : count.toLocaleString('en-IN')}
        <span className="text-teal-400">{suffix}</span>
      </div>
      <div className="text-sm text-slate-400 font-medium">{label}</div>
    </div>
  );
}

export function StatsSection() {
  const stats = [
    { value: '10000', suffix: '+', label: 'Returns filed this year' },
    { value: '4.9', suffix: '/5', label: 'Average rating from 2,000+ reviews' },
    { value: '50', suffix: '+', label: 'Expert CAs on call' },
    { value: '50', suffix: 'Cr+', label: 'Tax savings delivered' },
  ];

  return (
    <section className="bg-navy-900 py-16 md:py-20">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative ${
                index < stats.length - 1
                  ? 'md:border-r md:border-slate-700'
                  : ''
              }`}
            >
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
