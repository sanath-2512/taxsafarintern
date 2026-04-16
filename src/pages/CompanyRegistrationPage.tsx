import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Building, Users, Gavel, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CompanyRegistrationPage() {
  const types = [
    { title: 'Private Limited Company', price: '₹6,499', icon: Building, desc: 'Most popular choice for startups seeking VC funding and high scalability.' },
    { title: 'Limited Liability Partnership (LLP)', price: '₹4,999', icon: Users, desc: 'Ideal for professional services and small firms with lower compliance needs.' },
    { title: 'One Person Company (OPC)', price: '₹5,999', icon: Globe, desc: 'Perfect for solo entrepreneurs wanting limited liability without partners.' },
    { title: 'Section 8 (NGO)', price: '₹9,999', icon: Gavel, desc: 'For non-profit organizations promoting science, art, or social causes.' }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="Company Incorporation"
        subtitle="Bring your business idea to life with India's fastest company registration service. We handle the MCA application, DIN, and DSC processing."
        badge="Launch Startup"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((type, i) => (
            <Card key={i} className="border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in group" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-navy-50 flex items-center justify-center mb-5 group-hover:bg-navy-900 transition-colors">
                  <type.icon className="h-6 w-6 text-navy-900 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-navy-900 font-bold mb-2 h-12">{type.title}</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed flex-1">{type.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-teal-600 font-bold">{type.price}</span>
                  <Link to="/register" className="text-xs font-semibold text-navy-900 hover:text-teal-600 flex items-center">
                    Select <ArrowRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-24 grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-slate-50 rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">The Incorporation Package Includes:</h2>
            <div className="space-y-4">
              {[
                { t: '2 DIN & 2 DSC', d: 'Process Directors Identification Number and Digital Signature Certificates.' },
                { t: 'Name Approval (RUN)', d: 'Reservation of your desired unique company name with MCA.' },
                { t: 'Spice+ Application', d: 'Filing of E-MOA and E-AOA for formal incorporation.' },
                { t: 'PAN & TAN Card', d: 'Registration for Tax Identification Number and Deduction Account Number.' },
                { t: 'Bank Account Assistance', d: 'Introductory support for opening a corporate bank account.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="text-navy-900 font-bold text-sm mb-1">{item.t}</h4>
                    <p className="text-xs text-slate-500">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:pt-8">
             <div>
                <h3 className="text-3xl font-bold text-navy-900 mb-4 tracking-tight">Ready to incorporate your dream?</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Join 10,000+ founders who started their journey with TaxSafar. Our average turnaround time is just 7-10 working days.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-navy-900 text-white hover:bg-navy-800 h-14 px-8" asChild>
                    <Link to="/register">Register Now</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-slate-200 text-navy-900 h-14 px-8" asChild>
                    <Link to="/pricing">View Pricing</Link>
                  </Button>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-slate-100 rounded-2xl bg-white shadow-sm">
                   <div className="text-2xl font-bold text-teal-500 mb-1">99%</div>
                   <div className="text-xs text-slate-500 font-medium">Approval Success Rate</div>
                </div>
                <div className="p-4 border border-slate-100 rounded-2xl bg-white shadow-sm">
                   <div className="text-2xl font-bold text-teal-500 mb-1">24h</div>
                   <div className="text-xs text-slate-500 font-medium">Initial Processing</div>
                </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}
