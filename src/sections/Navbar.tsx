'use client';

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/constants';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const servicesNav = NAV_ITEMS.find(item => item.label === 'Services');
  const otherNavItems = NAV_ITEMS.filter(item => item.label !== 'Home' && item.label !== 'Services');

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-navy-900 text-white py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+919784818899" className="flex items-center gap-1.5 hover:text-teal-300 transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">+91 97848 18899</span>
            </a>
            <a href="mailto:support@taxsafar.com" className="flex items-center gap-1.5 hover:text-teal-300 transition-colors">
              <Mail className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">support@taxsafar.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/partner/login" className="hover:text-teal-300 transition-colors">
              Partner Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          'transition-all duration-300 border-b',
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm'
            : 'bg-white border-transparent'
        )}
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center group-hover:shadow-md transition-shadow">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-navy-900 leading-tight">TaxSafar</span>
                <span className="text-xs text-slate-500 leading-tight">Tax & Compliance</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  location.pathname === '/'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
                )}
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className={cn(
                    'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors',
                    location.pathname.startsWith('/services')
                      ? 'text-teal-600 bg-teal-50'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
                  )}
                >
                  Services
                  <ChevronDown className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    servicesOpen && 'rotate-180'
                  )} />
                </button>

                {/* Dropdown Panel */}
                <div
                  className={cn(
                    'absolute top-full left-0 mt-1 w-[340px] bg-white rounded-xl shadow-xl border border-slate-100 p-3 transition-all duration-200 origin-top',
                    servicesOpen
                      ? 'opacity-100 scale-100 pointer-events-auto'
                      : 'opacity-0 scale-95 pointer-events-none'
                  )}
                >
                  <div className="grid gap-1">
                    {servicesNav?.children?.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center transition-colors">
                          <div className="w-2 h-2 rounded-full bg-teal-500" />
                        </div>
                        <span className="text-sm font-medium text-slate-700 group-hover:text-teal-600">
                          {service.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {otherNavItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                    location.pathname === item.href
                      ? 'text-teal-600 bg-teal-50'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="ghost" asChild className="text-slate-700 hover:text-teal-600">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild className="bg-navy-900 hover:bg-navy-800 text-white">
                <Link to="/register">Get Started</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-slate-700">
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] sm:w-[400px] p-0">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="p-6 border-b border-slate-100">
                    <Link to="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">T</span>
                      </div>
                      <span className="font-bold text-xl text-navy-900">TaxSafar</span>
                    </Link>
                  </div>

                  {/* Mobile Nav Links */}
                  <nav className="flex-1 overflow-y-auto p-4">
                    <div className="flex flex-col gap-1">
                      <Link
                        to="/"
                        className="px-4 py-3 text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Home
                      </Link>

                      <div className="px-4 py-2">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Services</span>
                        <div className="mt-2 flex flex-col gap-1 pl-3 border-l-2 border-teal-200">
                          {servicesNav?.children?.map((service) => (
                            <Link
                              key={service.href}
                              to={service.href}
                              className="py-2.5 text-sm text-slate-600 hover:text-teal-600 transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {otherNavItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="px-4 py-3 text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </nav>

                  {/* Mobile CTA */}
                  <div className="p-6 border-t border-slate-100 space-y-3">
                    <Button variant="outline" asChild className="w-full border-slate-200">
                      <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                    </Button>
                    <Button asChild className="w-full bg-navy-900 hover:bg-navy-800 text-white">
                      <Link to="/register" onClick={() => setIsOpen(false)}>Get Started</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
