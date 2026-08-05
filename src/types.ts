export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  category: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  shopifyFeatures: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  image: string;
  secondaryImages?: string[];
  mockupType: 'desktop' | 'mobile' | 'editorial' | 'duo';
  accentColor: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Service {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  iconName: string;
  accent: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  company: string;
  metric: string;
  avatar: string;
}

export interface CursorState {
  text: string;
  variant: 'default' | 'hover' | 'view' | 'drag' | 'open';
  active: boolean;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}
