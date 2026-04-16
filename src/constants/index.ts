import type { Service, Testimonial, Stat, PricingTier, ProcessStep, FAQ, NavItem } from '@/types';

// Navigation Items
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Return Filing', href: '/services/return-filing' },
      { label: 'GST Registration', href: '/services/gst-registration' },
      { label: 'Company Registration', href: '/services/company-registration' },
      { label: 'Virtual Accounting', href: '/services/virtual-accounting' },
      { label: 'Consultancy', href: '/services/consultancy' },
      { label: 'Loan Assistance', href: '/services/loan-assistance' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Hero Stats
export const HERO_STATS: Stat[] = [
  { id: '1', value: '50', suffix: '+', label: 'Expert CAs' },
  { id: '2', value: '10', suffix: 'K+', label: 'Returns Filed' },
  { id: '3', value: '4.9', suffix: '', label: 'Rating' },
  { id: '4', value: '99', suffix: '%', label: 'Success Rate' },
];

// Services
export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Return Filing',
    description: 'Expert-led ITR, GST, TDS, and FSSAI filing services with guaranteed accuracy and on-time submission.',
    icon: 'FileText',
    features: ['Income Tax Returns', 'GST Returns', 'TDS Filing', 'FSSAI Compliance'],
    href: '/services/return-filing',
    price: 499,
  },
  {
    id: '2',
    title: 'GST Registration',
    description: 'Complete GST registration services for businesses with end-to-end documentation support.',
    icon: 'Receipt',
    features: ['New Registration', 'GST Amendment', 'Cancellation', 'Annual Filing'],
    href: '/services/gst-registration',
    price: 999,
  },
  {
    id: '3',
    title: 'Company Registration',
    description: 'Start your business journey with hassle-free company incorporation and legal compliance.',
    icon: 'Building2',
    features: ['Pvt Ltd Registration', 'LLP Formation', 'OPC Setup', 'Compliance'],
    href: '/services/company-registration',
    price: 2999,
  },
  {
    id: '4',
    title: 'Virtual Accounting',
    description: 'Cloud-based bookkeeping and accounting services tailored to your business needs.',
    icon: 'Calculator',
    features: ['Bookkeeping', 'Financial Reports', 'Bank Reconciliation', 'Payroll'],
    href: '/services/virtual-accounting',
    price: 1499,
  },
  {
    id: '5',
    title: 'Business Consultancy',
    description: 'Strategic guidance for startups and businesses to navigate tax and compliance challenges.',
    icon: 'Lightbulb',
    features: ['Startup Advisory', 'Tax Planning', 'Business Structure', 'Growth Strategy'],
    href: '/services/consultancy',
    price: 1999,
  },
  {
    id: '6',
    title: 'Loan Assistance',
    description: 'Expert help in securing business loans with complete documentation support.',
    icon: 'Banknote',
    features: ['Business Loans', 'Home Loans', 'Personal Loans', 'Documentation'],
    href: '/services/loan-assistance',
    price: 799,
  },
];

// Process Steps
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: '1',
    number: 1,
    title: 'Create Account',
    description: 'Sign up with your basic details and verify your email to get started.',
  },
  {
    id: '2',
    number: 2,
    title: 'Select Service',
    description: 'Choose from our wide range of tax and compliance services.',
  },
  {
    id: '3',
    number: 3,
    title: 'Upload Documents',
    description: 'Securely upload your documents through our encrypted portal.',
  },
  {
    id: '4',
    number: 4,
    title: 'Get It Done',
    description: 'Our experts process your request and deliver within 24-48 hours.',
  },
];

// Pricing Tiers
export const PRICING_TIERS: PricingTier[] = [
  {
    id: '1',
    name: 'Basic',
    description: 'Perfect for individuals and small businesses',
    price: 499,
    period: 'per filing',
    features: [
      'Income Tax Return Filing',
      'Basic Tax Consultation',
      'Document Review',
      'Email Support',
      'Standard Processing',
    ],
    cta: 'Get Started',
  },
  {
    id: '2',
    name: 'Professional',
    description: 'Ideal for growing businesses and professionals',
    price: 1499,
    period: 'per month',
    features: [
      'Everything in Basic',
      'GST Return Filing',
      'Quarterly Compliance',
      'Priority Support',
      'Dedicated Account Manager',
      'Tax Planning Session',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    id: '3',
    name: 'Enterprise',
    description: 'Complete solution for enterprises',
    price: 4999,
    period: 'per month',
    features: [
      'Everything in Professional',
      'Company Registration',
      'Annual Compliance',
      'Virtual Accounting',
      '24/7 Phone Support',
      'Custom Solutions',
    ],
    cta: 'Contact Sales',
  },
];

// Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    role: 'Founder',
    company: 'TechStart India',
    content: 'TaxSafar made our company registration incredibly smooth. Their team handled everything professionally and we were up and running in just a week.',
    avatar: 'RS',
    rating: 5,
  },
  {
    id: '2',
    name: 'Priya Patel',
    role: 'CFO',
    company: 'Growth Ventures',
    content: 'The virtual accounting service has been a game-changer for us. Real-time reports and expert advice have helped us make better financial decisions.',
    avatar: 'PP',
    rating: 5,
  },
  {
    id: '3',
    name: 'Amit Kumar',
    role: 'Freelancer',
    company: 'Self-Employed',
    content: 'I used to dread tax season, but TaxSafar makes ITR filing so simple. The team is responsive and always available for queries.',
    avatar: 'AK',
    rating: 5,
  },
  {
    id: '4',
    name: 'Sneha Gupta',
    role: 'Director',
    company: 'Retail Solutions Pvt Ltd',
    content: 'Their GST compliance service is top-notch. Never missed a deadline since we started working with them. Highly recommended!',
    avatar: 'SG',
    rating: 5,
  },
];

// FAQs
export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How long does it take to file an Income Tax Return?',
    answer: 'Once you upload all required documents, our experts typically complete ITR filing within 24-48 hours. You\'ll receive the acknowledgment and filed return via email.',
  },
  {
    id: '2',
    question: 'What documents do I need for GST registration?',
    answer: 'You\'ll need PAN card, Aadhaar card, business address proof, bank account details, and photographs. Our team will guide you through the complete documentation process.',
  },
  {
    id: '3',
    question: 'Is my data secure with TaxSafar?',
    answer: 'Absolutely. We use bank-grade 256-bit encryption for all data transfers and storage. Your information is never shared with third parties without your consent.',
  },
  {
    id: '4',
    question: 'Can I track the status of my service request?',
    answer: 'Yes, you can track the real-time status of all your requests through your dashboard. You\'ll also receive email and SMS updates at each stage.',
  },
  {
    id: '5',
    question: 'What if I need help after business hours?',
    answer: 'Professional and Enterprise plan subscribers have access to 24/7 support. Basic plan users can reach us during business hours (9 AM - 7 PM IST).',
  },
];

// Trust Badges
export const TRUST_BADGES = [
  { id: '1', label: 'ISO 27001 Certified', icon: 'Shield' },
  { id: '2', label: '256-bit Encryption', icon: 'Lock' },
  { id: '3', label: 'RBI Compliant', icon: 'Building' },
  { id: '4', label: 'GST Registered', icon: 'CheckCircle' },
];
