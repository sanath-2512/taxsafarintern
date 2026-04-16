import { PageHero } from '@/sections/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, Mail, MapPin, Instagram, Twitter, Linkedin, Facebook, Send } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="pb-20">
      <PageHero
        title="We're here to help you grow"
        subtitle="Have a question about tax, registration, or business compliance? Our experts are ready to provide clear, actionable advice."
        badge="Contact Support"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid lg:grid-cols-[40%_60%] gap-8">
          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            <Card className="bg-navy-900 text-white border-none shadow-xl overflow-hidden relative">
              <CardContent className="p-8 md:p-10">
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-teal-400 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-white">Phone</div>
                      <a href="tel:+919784818899" className="text-slate-400 hover:text-teal-300 transition-colors">+91 97848 18899</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-teal-400 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-white">Email</div>
                      <a href="mailto:support@taxsafar.com" className="text-slate-400 hover:text-teal-300 transition-colors">support@taxsafar.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-teal-400 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-white">Office</div>
                      <div className="text-slate-400 leading-relaxed">
                        Jaipur, Rajasthan, India
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                   <div className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Follow Us</div>
                   <div className="flex items-center gap-4">
                      {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                        <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 transition-all">
                           <Icon className="h-5 w-5" />
                        </a>
                      ))}
                   </div>
                </div>
              </CardContent>
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="border-slate-100 shadow-xl bg-white p-8 md:p-12">
               <div className="mb-10">
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">Send us a message</h3>
                  <p className="text-slate-500">Expect a response within 2-4 business hours.</p>
               </div>

               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-navy-900 uppercase">First Name</label>
                        <Input placeholder="John" className="h-12 border-slate-200 focus:ring-teal-500" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-navy-900 uppercase">Last Name</label>
                        <Input placeholder="Doe" className="h-12 border-slate-200 focus:ring-teal-500" />
                     </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-navy-900 uppercase">Email Address</label>
                        <Input type="email" placeholder="john@example.com" className="h-12 border-slate-200 focus:ring-teal-500" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-navy-900 uppercase">Phone Number</label>
                        <Input placeholder="+91 98765 43210" className="h-12 border-slate-200 focus:ring-teal-500" />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold text-navy-900 uppercase">Subject</label>
                     <Input placeholder="Inquiry about GST Registration" className="h-12 border-slate-200 focus:ring-teal-500" />
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold text-navy-900 uppercase">Message</label>
                     <textarea 
                        className="w-full min-h-[150px] rounded-md border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                        placeholder="Tell us how we can help you..."
                     />
                  </div>

                  <Button className="w-full h-14 bg-teal-500 hover:bg-teal-600 text-white font-bold text-lg gap-2 shadow-lg shadow-teal-500/20">
                     Send Message <Send className="h-5 w-5" />
                  </Button>
               </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
