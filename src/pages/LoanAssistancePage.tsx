import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Banknote, Home, ShoppingBag, Coins, HandCoins, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LoanAssistancePage() {
  const loans = [
    { title: 'Business MSME Loan', desc: 'Secure working capital or growth funds for your firm with low-interest government schemes.', icon: Building2 },
    { title: 'Home Loans', desc: 'Easiest documentation and fastest approval for your dream home with top banking partners.', icon: Home },
    { title: 'Personal Loans', desc: 'Quick funds for personal needs with minimal documentation and transparent processing.', icon: ShoppingBag },
    { title: 'Mortgage Loan', desc: 'Unlock the value of your property with our competitive loan-against-property solutions.', icon: HandCoins }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="Business & Personal Loan Assistance"
        subtitle="Hassle-free loan processing with complete documentation support. We bridge the gap between your financial needs and banking approvals."
        badge="Fund Your Growth"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loans.map((loan, i) => (
            <Card key={i} className="border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mb-6 mx-auto">
                  <loan.icon className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3">{loan.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{loan.desc}</p>
                <Button variant="link" className="text-teal-600 font-bold p-0" asChild>
                  <Link to="/contact">Apply Now</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-24 grid lg:grid-cols-2 gap-16 items-center">
           <div className="order-2 lg:order-1">
              <div className="relative p-8 bg-slate-50 rounded-[2rem] border border-slate-100 italic font-mono text-slate-400">
                  // LOAN ELIGIBILITY ENGINE RELOADING...
                  <div className="mt-4 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                     <div className="w-2/3 h-full bg-teal-500 rounded-full" />
                  </div>
                  <div className="mt-8 flex gap-4">
                     <Coins className="h-10 w-10 text-teal-200" />
                     <Banknote className="h-10 w-10 text-teal-200 opacity-50" />
                  </div>
              </div>
           </div>

           <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-bold text-navy-900 tracking-tight">Why process your loan with us?</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                 Banks don't just look at files; they look at eligibility. We verify your credit score, financial records, and documents before submission to ensure success.
              </p>
              
              <div className="space-y-4">
                 {[
                   'Highest Approval Probability with Pre-checks',
                   'Multiple Bank Comparisons for Lowest Rates',
                   'End-to-End Documentation Handling',
                   'Zero Upfront Charges for Consultation'
                 ].map(point => (
                   <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-teal-500 mt-0.5" />
                      <span className="text-slate-700 font-medium">{point}</span>
                   </div>
                 ))}
              </div>

              <div className="pt-4">
                 <Button size="lg" className="bg-navy-900 text-white h-14 px-10" asChild>
                    <Link to="/contact">Check Eligibility Free</Link>
                 </Button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
