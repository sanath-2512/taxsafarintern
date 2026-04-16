import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, Landmark, ShieldCheck, TrendingUp, PieChart, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export function VirtualAccountingPage() {
  const services = [
    { title: 'Tally & Zoho Integration', desc: 'Cloud-based accounting sync with real-time updates for your financial books.', icon: Calculator },
    { title: 'Payroll Management', desc: 'Automated salary processing, PF, ESI, and Professional Tax compliance.', icon: Users },
    { title: 'Bank Reconciliation', desc: 'Regular matching of bank statements to ensure zero discrepancies.', icon: Landmark },
    { title: 'Financial Reporting', desc: 'Monthly P&L statements, Balance sheet analysis, and Cash flow reports.', icon: PieChart },
    { title: 'Accounts Payable/Receivable', desc: 'Timely tracking of invoices and payments to maintain healthy cashflow.', icon: Briefcase },
    { title: 'Year-end Closing', desc: 'Final audit preparation and seamless closing of financial year books.', icon: ShieldCheck }
  ];

  function Users({ className }: { className?: string }) {
    return <Briefcase className={className} />; // Fallback since I reused icons
  }

  return (
    <div className="pb-20">
      <PageHero
        title="Cloud Accounting & Bookkeeping"
        subtitle="Ditch the messy spreadsheets. Get a dedicated virtual accounting team to handle your books, payroll, and financial reports from anywhere."
        badge="Virtual CFO"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Card key={i} className="border-slate-100 hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-6">
                  <s.icon className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-24">
           <div className="bg-navy-900 rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 text-white">
              <div className="lg:w-1/2 space-y-6">
                 <h2 className="text-3xl font-bold leading-tight">Professional accounting without the high cost of a Full-time CA</h2>
                 <p className="text-slate-400 text-lg">
                    Our virtual accounting service gives you the expertise of a senior CA team at a fraction of the cost. Scale your team up or down as your business grows.
                 </p>
                 <div className="flex flex-wrap gap-4 pt-4">
                    <div className="flex items-center gap-2">
                       <ShieldCheck className="h-5 w-5 text-teal-400" />
                       <span className="text-sm">ISO Certified Security</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <TrendingUp className="h-5 w-5 text-teal-400" />
                       <span className="text-sm">Real-time Insights</span>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                 {[
                   { v: '60%', l: 'Cost Reduction' },
                   { v: '100%', l: 'Compliance Accuracy' },
                   { v: '24/7', l: 'Reporting Access' },
                   { v: '15+', l: 'CA Experts' }
                 ].map((stat, idx) => (
                   <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-sm">
                      <div className="text-2xl font-bold mb-1 text-teal-400">{stat.v}</div>
                      <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{stat.l}</div>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        <div className="mt-20 text-center">
           <h3 className="text-2xl font-bold text-navy-900 mb-8">Ready to streamline your finances?</h3>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white w-full sm:w-64 h-14" asChild>
                <Link to="/register">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-200 text-navy-900 w-full sm:w-64 h-14" asChild>
                <Link to="/contact">Request Demo</Link>
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
