import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Target, Users, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function AboutPage() {
  const stats = [
    { label: 'Founded', value: '2018' },
    { label: 'Happy Clients', value: '10,000+' },
    { label: 'Expert CAs', value: '50+' },
    { label: 'Offices', value: '5' }
  ];

  const values = [
    { title: 'Transparency', desc: 'No hidden fees or complex jargon. We keep everything clear and honest.', icon: Target },
    { title: 'Excellence', desc: 'We take pride in our precision and commitment to zero-error compliance.', icon: Award },
    { title: 'Trust', desc: 'Your data security and confidentiality are our highest priorities.', icon: Heart },
    { title: 'Ease', desc: 'Business is hard. Tax shouldn\'t be. We make compliance effortless.', icon: Users }
  ];

  return (
    <div className="pb-20">
      <PageHero
        title="Making tax compliance effortless for everyone"
        subtitle="We started TaxSafar with a simple goal: to help Indian businesses navigate the complex world of tax and registration without the stress."
        badge="Our Story"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 md:py-20 border-b border-slate-100">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        <section className="py-20 grid lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-6">
              <h2 className="text-3xl font-bold text-navy-900 tracking-tight">Built by founders, for founders</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                 TaxSafar was born out of frustration with the slow, traditional, and often confusing world of tax compliance. We realized that while India was digitizing fast, the CA industry was still stuck in paper trails and physical meetings.
              </p>
              <p className="text-slate-600 leading-relaxed">
                 Today, we combine cutting-edge technology with the wisdom of experienced Chartered Accountants to offer a seamless, digital-first experience. Whether you're a solarpreneur or a growing mid-sized corp, we're here to be your financial backbone.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                 <Button className="bg-navy-900 text-white hover:bg-navy-800" asChild>
                    <Link to="/contact">Work with us</Link>
                 </Button>
              </div>
           </div>
           
           <div className="relative">
              <div className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden relative shadow-inner flex items-center justify-center p-12">
                 <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                    {values.map((v, i) => (
                      <div key={i} className="aspect-square bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                         <v.icon className="h-6 w-6 text-teal-500 mb-2" />
                         <span className="text-[10px] font-bold text-navy-900 uppercase">{v.title}</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        <section className="bg-teal-50 rounded-[3rem] p-8 md:p-20 text-center">
           <h2 className="text-3xl font-bold text-navy-900 mb-6">Our Mission</h2>
           <p className="max-w-3xl mx-auto text-xl text-teal-800 leading-relaxed font-medium">
             "To empower Indian entrepreneurship by removing the barriers of complex compliance, enabling founders to focus 100% on their passion and growth."
           </p>
        </section>
      </div>
    </div>
  );
}
