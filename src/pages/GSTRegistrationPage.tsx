import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Building2, UserCheck, Scale, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GSTRegistrationPage() {
  const steps = [
    { title: 'New Registration', desc: 'Get your GSTIN in 3-5 working days with expert guidance on documentation.' },
    { title: 'Composition Scheme', desc: 'Simplified GST compliance for small taxpayers with lower tax rates.' },
    { title: 'GST Amendments', desc: 'Update your business details, address, or partners in your existing GST profile.' },
    { title: 'GST Cancellation', desc: 'Proper closure of business GST to avoid future liabilities and penalties.' }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="GST Registration & Support"
        subtitle="Accelerate your business with professional GST services. From fresh registration to annual returns, we handle the entire GST lifecycle."
        badge="GST Solutions"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Card key={i} className="border-slate-200 hover:border-teal-300 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 mx-auto group-hover:bg-teal-50 transition-colors">
                  <Landmark className="h-8 w-8 text-navy-900 group-hover:text-teal-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">What documents do you need?</h2>
            <p className="text-slate-600">Prepare these basic documents and we'll handle the rest of the application.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <h4 className="text-navy-900 font-bold mb-4 flex items-center gap-2">
                   <UserCheck className="h-5 w-5 text-teal-500" /> Individual / Sole Prop
                </h4>
                <ul className="space-y-3">
                  {['PAN Card & Aadhaar Card', 'Photograph of Owner', 'Bank Account Details', 'Address Proof (Electricity Bill/Rent Agreement)'].map(d => (
                    <li key={d} className="text-sm text-slate-600 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-teal-400" /> {d}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <h4 className="text-navy-900 font-bold mb-4 flex items-center gap-2">
                   <Building2 className="h-5 w-5 text-teal-500" /> Partnership / Company
                </h4>
                <ul className="space-y-3">
                  {['MOA / AOA / Partnership Deed', 'Board Resolution for GST', 'PAN Card of Company/Firm', 'Address Proof of Business Place'].map(d => (
                    <li key={d} className="text-sm text-slate-600 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-teal-400" /> {d}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 bg-navy-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
             <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">Don't risk penalties for non-compliance</h3>
                <p className="text-slate-400 mb-8">Late filing of GST returns can cost up to ₹50 per day. Our automated reminders ensure you never miss a deadline.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button className="bg-teal-500 hover:bg-teal-600 text-white w-full sm:w-auto px-10 h-12" asChild>
                    <Link to="/register">Register GST Today</Link>
                  </Button>
                  <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 w-full sm:w-auto px-10 h-12" asChild>
                    <Link to="/contact">Consult an Expert</Link>
                  </Button>
                </div>
             </div>
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          </div>
        </section>
      </div>
    </div>
  );
}
