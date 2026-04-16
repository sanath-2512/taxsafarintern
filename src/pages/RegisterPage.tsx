import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export function RegisterPage() {
  return (
    <div className="min-h-[90vh] flex flex-col lg:flex-row items-stretch bg-white">
      {/* Left Wall - Marketing Content */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy-900 p-16 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-16">
            <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-xl">T</div>
            <span className="font-bold text-2xl">TaxSafar</span>
          </Link>
          
          <h2 className="text-4xl font-bold mb-6 tracking-tight">The easiest way to manage your business compliance.</h2>
          
          <div className="space-y-6 max-w-md">
            {[
              { t: 'Built-in Document Vault', d: 'Securely store and share all your legal documents in one place.' },
              { t: 'Dedicated Account Manager', d: 'Expert CAs available via chat and call for personalized advice.' },
              { t: 'Automated Reminders', d: 'Never miss a tax deadline with our smart notification engine.' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-teal-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white">{item.t}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
           <div className="flex items-center gap-3 mb-4">
              <div className="flex -space-x-2">
                 {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-navy-900" />)}
              </div>
              <span className="text-sm text-teal-400 font-bold">Join 10,000+ happy founders</span>
           </div>
           <p className="text-xs text-slate-500">"TaxSafar saved us hours of paperwork and thousands in potential penalties. Highly recommended!"</p>
        </div>

        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Right Wall - Registration Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16">
         <div className="w-full max-w-md space-y-8">
            <div className="lg:hidden text-center mb-8">
               <Link to="/" className="inline-flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-xl">T</div>
                  <span className="font-bold text-2xl text-navy-900">TaxSafar</span>
               </Link>
            </div>

            <div>
               <h3 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
                  Get Started <Sparkles className="h-6 w-6 text-teal-500" />
               </h3>
               <p className="text-slate-500 mt-2">Create your account to start your compliance journey.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-1.5 focus-within:text-teal-600 transition-colors">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                        <Input placeholder="John Doe" className="h-11 bg-slate-50 border-transparent focus:bg-white focus:border-teal-500 shadow-sm transition-all" />
                     </div>
                     <div className="space-y-1.5 focus-within:text-teal-600 transition-colors">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Company Name</label>
                        <Input placeholder="Acme Inc." className="h-11 bg-slate-50 border-transparent focus:bg-white focus:border-teal-500 shadow-sm transition-all" />
                     </div>
                  </div>

                  <div className="space-y-1.5 focus-within:text-teal-600 transition-colors">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                     <Input type="email" placeholder="john@company.com" className="h-11 bg-slate-50 border-transparent focus:bg-white focus:border-teal-500 shadow-sm transition-all" />
                  </div>

                  <div className="space-y-1.5 focus-within:text-teal-600 transition-colors">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                     <Input placeholder="+91 97848 18899" className="h-11 bg-slate-50 border-transparent focus:bg-white focus:border-teal-500 shadow-sm transition-all" />
                  </div>

                  <div className="space-y-1.5 focus-within:text-teal-600 transition-colors">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Password</label>
                     <Input type="password" placeholder="••••••••" className="h-11 bg-slate-50 border-transparent focus:bg-white focus:border-teal-500 shadow-sm transition-all" />
                  </div>
               </div>

               <div className="pt-4 space-y-4">
                  <Button className="w-full h-12 bg-teal-500 hover:bg-teal-600 text-white font-bold text-base shadow-xl shadow-teal-500/10">
                    Create Account
                  </Button>
                  <p className="text-center text-xs text-slate-400">
                     By clicking "Create Account", you agree to our <Link to="/terms" className="text-navy-900 font-bold hover:underline">Terms</Link> and <Link to="/privacy" className="text-navy-900 font-bold hover:underline">Privacy Policy</Link>.
                  </p>
               </div>
            </form>

            <div className="text-center">
              <span className="text-sm text-slate-500">Already have an account? </span>
              <Link to="/login" className="text-sm font-bold text-teal-600 hover:text-teal-700">Login here</Link>
            </div>

            <div className="flex items-center justify-center gap-2 text-slate-300">
               <ShieldCheck className="h-4 w-4" />
               <span className="text-[10px] uppercase font-bold tracking-widest">Encrypted & Secure</span>
            </div>
         </div>
      </div>
    </div>
  );
}
