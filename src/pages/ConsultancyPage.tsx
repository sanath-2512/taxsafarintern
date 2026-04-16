import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Target, Rocket, ShieldAlert, BadgeCheck, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ConsultancyPage() {
  const expertise = [
    { title: 'Tax Planning', desc: 'Legally minimize your tax liability with smart investments and structured corporate planning.', icon: Target },
    { title: 'Startup Advisory', desc: 'End-to-end guidance for founders on valuation, equity, and regulatory compliance.', icon: Rocket },
    { title: 'Compliance Audit', desc: 'Identify risk areas and fix compliance gaps before they turn into heavy legal issues.', icon: ShieldAlert },
    { title: 'Business Structure', desc: 'Choosing between LLPs, Companies, or OPCs based on your long-term business goals.', icon: Lightbulb }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="Strategic Business Consultancy"
        subtitle="Beyond just filing papers. We provide data-driven insights and tax-saving strategies to help your business thrive in the Indian regulatory landscape."
        badge="Expert Advisory"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertise.map((exp, i) => (
            <Card key={i} className="border-slate-200 hover:border-teal-500 transition-all duration-300 group">
              <CardContent className="p-10 flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 transition-colors">
                  <exp.icon className="h-8 w-8 text-navy-900 group-hover:text-teal-600 transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900 mb-2">{exp.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{exp.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-24 grid lg:grid-cols-[40%_60%] gap-12 items-center">
           <div className="relative">
              <div className="aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden shadow-inner flex flex-col items-center justify-center p-8 gap-4">
                 <BadgeCheck className="h-16 w-16 text-teal-500" />
                 <div className="text-navy-900 font-bold text-lg text-center">Certified Senior CAs</div>
                 <div className="text-slate-400 text-sm italic">Verified Advisors Only</div>
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
                 <div className="text-2xl font-bold text-navy-900 leading-none">15+</div>
                 <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">Specialists</div>
              </div>
           </div>

           <div className="space-y-8">
              <h2 className="text-3xl font-bold text-navy-900">Customized Advisory for Modern Businesses</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                 Every business is unique. Our consultancy services are tailored to your specific industry, growth stage, and financial goals. We don't just solve problems; we prevent them.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                 {[
                   'Pre-Investment Due Diligence',
                   'Cross-border Transaction Advisory',
                   'Internal Control Systems',
                   'M&A and Structural Planning'
                 ].map(item => (
                   <div key={item} className="p-4 border border-slate-100 rounded-xl flex items-center gap-3">
                      <FileText className="h-4 w-4 text-teal-500" />
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                   </div>
                 ))}
              </div>

              <div className="pt-4">
                 <Button size="lg" className="bg-navy-900 text-white hover:bg-navy-800 h-14 px-10" asChild>
                    <Link to="/contact">Schedule a Strategy Session</Link>
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
