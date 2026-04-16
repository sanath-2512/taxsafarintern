// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  href: string;
  price?: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

// Stats Types
export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

// Pricing Types
export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: number;
  period: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

// Process Step Types
export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Feature Types
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
