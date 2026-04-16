import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, ArrowRight, Lock, Mail } from 'lucide-react';

export function LoginPage() {
  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 bg-slate-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-xl">T</div>
            <span className="font-bold text-2xl text-navy-900">TaxSafar</span>
          </Link>
          <h2 className="text-3xl font-bold text-navy-900">Welcome back</h2>
          <p className="mt-2 text-slate-500">Sign in to your compliance dashboard</p>
        </div>

        <Card className="border-slate-100 shadow-xl">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-4">
               <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-900 uppercase flex items-center gap-2">
                    <Mail className="h-3 w-3" /> Email Address
                  </label>
                  <Input type="email" placeholder="name@company.com" className="h-11" />
               </div>
               <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-navy-900 uppercase flex items-center gap-2">
                      <Lock className="h-3 w-3" /> Password
                    </label>
                    <Link to="/forgot-password" title="Forgot Password" className="text-xs font-semibold text-teal-600 hover:text-teal-700">Forgot?</Link>
                  </div>
                  <Input type="password" placeholder="••••••••" className="h-11" />
               </div>
            </div>

            <Button className="w-full h-11 bg-navy-900 hover:bg-navy-800 text-white font-bold shadow-lg">
              Sign In
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400">Or continue with</span></div>
            </div>

            <div className="grid grid-cols-1 gap-4">
               <Button variant="outline" className="border-slate-200 gap-2 h-11">
                  <svg className="h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Google
               </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-slate-500">
          Don't have an account? <Link to="/register" className="font-bold text-teal-600 hover:text-teal-300 transition-colors">Create account</Link>
        </p>

        <div className="flex items-center justify-center gap-2 text-slate-400">
           <ShieldCheck className="h-4 w-4" />
           <span className="text-[10px] uppercase font-bold tracking-widest">Enterprise Grade Security</span>
        </div>
      </div>
    </div>
  );
}
