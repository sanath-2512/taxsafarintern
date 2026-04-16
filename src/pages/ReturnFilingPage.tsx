import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, FileText, Receipt, PieChart, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ReturnFilingPage() {
  const items = [
    {
      title: 'Income Tax Return (ITR)',
      desc: 'Expert assistance for individuals, businesses, and corporates to file ITR accurately and claim maximum refunds.',
      icon: FileText
    },
    {
      title: 'GST Returns',
      desc: 'Monthly and quarterly GST filing for businesses to stay compliant and avoid heavy penalties.',
      icon: Receipt
    },
    {
      title: 'TDS Filing',
      desc: 'Quarterly TDS return preparation and filing with validation against traces and income tax records.',
      icon: PieChart
    },
    {
      title: 'Audit & Compliance',
      desc: 'Statutory and internal tax audits led by experienced CAs to ensure zero compliance gaps.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="Expert Return Filing Services"
        subtitle="Stay compliant and maximize your tax savings with India's most trusted tax platform. Our expert CAs handle the complexity so you don't have to."
        badge="Tax Compliance"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <Card key={i} className="border-slate-200 hover:shadow-lg transition-all duration-300 animate-fade-in group" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-500 transition-colors">
                  <item.icon className="h-6 w-6 text-teal-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-navy-900 font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy-900">Why file your returns with TaxSafar?</h2>
            <p className="text-slate-600 text-lg">
              Filing returns is not just a legal requirement; it's a financial statement of your business. We ensure it's done right the first time.
            </p>
            <ul className="space-y-4">
              {[
                'Maximum Tax Savings with Expert Planning',
                'Zero Error Guarantee & Internal Audits',
                '24/7 Digital Dashboard Tracking',
                'Dedicated CA for Personalized Support'
              ].map(benefit => (
                <li key={benefit} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white gap-2" asChild>
                <Link to="/register">Start Filing Now <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="bg-slate-100 rounded-3xl aspect-video overflow-hidden relative shadow-inner flex items-center justify-center p-8">
             <div className="text-center">
                <FileText className="h-20 w-20 text-teal-200 mx-auto mb-4" />
                <div className="text-slate-400 font-medium font-mono">SECURE DOCUMENT STORAGE</div>
             </div>
             {/* Abstract design elements */}
             <div className="absolute top-8 right-8 w-24 h-24 border-4 border-white/40 rounded-full" />
             <div className="absolute bottom-12 left-12 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl" />
          </div>
        </section>
      </div>
    </div>
  );
}
