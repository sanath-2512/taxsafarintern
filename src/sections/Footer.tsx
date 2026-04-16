'use client';

import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Return Filing', href: '/services/return-filing' },
    { label: 'GST Registration', href: '/services/gst-registration' },
    { label: 'Company Registration', href: '/services/company-registration' },
    { label: 'Virtual Accounting', href: '/services/virtual-accounting' },
    { label: 'Business Consultancy', href: '/services/consultancy' },
    { label: 'Loan Assistance', href: '/services/loan-assistance' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Help Center', href: '/help' },
    { label: 'Guides', href: '/guides' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Security', href: '/security' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/taxsafar', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com/taxsafar', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/taxsafar', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/taxsafar.official', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Main Footer */}
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-navy-900 leading-tight">TaxSafar</span>
                <span className="text-xs text-slate-500 leading-tight">Tax & Compliance</span>
              </div>
            </Link>
            <p className="text-sm text-slate-600 mb-6 max-w-xs leading-relaxed">
              Simplifying tax compliance for Indian businesses.
              Expert CAs, transparent pricing, zero hassle.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+919784818899"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 transition-colors"
              >
                <Phone className="h-4 w-4 text-teal-500" />
                +91 97848 18899
              </a>
              <a
                href="mailto:support@taxsafar.com"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 transition-colors"
              >
                <Mail className="h-4 w-4 text-teal-500" />
                support@taxsafar.com
              </a>
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-teal-500 flex-shrink-0 mt-0.5" />
                <span>Jaipur, Rajasthan, India</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-navy-900 mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-600 hover:text-teal-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-navy-900 mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-600 hover:text-teal-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-navy-900 mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-600 hover:text-teal-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-semibold text-navy-900 mb-3 mt-6 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-600 hover:text-teal-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-navy-900 mb-4 uppercase tracking-wider">Stay Updated</h4>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Subscribe for tax tips and compliance updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="you@email.com"
                className="h-10 text-sm border-slate-200 focus:border-teal-500 focus:ring-teal-500"
              />
              <Button size="icon" className="bg-teal-500 hover:bg-teal-600 h-10 w-10 flex-shrink-0">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} TaxSafar. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-teal-500 hover:text-white transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
