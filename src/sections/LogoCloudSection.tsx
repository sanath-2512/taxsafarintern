'use client';

const logos = [
  { name: 'TechStart', abbr: 'TS' },
  { name: 'GrowthVentures', abbr: 'GV' },
  { name: 'FinFlow', abbr: 'FF' },
  { name: 'RetailMart', abbr: 'RM' },
  { name: 'DataSync', abbr: 'DS' },
  { name: 'CloudPeak', abbr: 'CP' },
];

export function LogoCloudSection() {
  return (
    <section className="bg-white py-12 md:py-16 border-b border-slate-100">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-slate-500 mb-8 font-medium">
          Trusted by fast-growing businesses across India
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((logo, index) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-500">{logo.abbr}</span>
              </div>
              <span className="text-base font-semibold text-slate-400">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
