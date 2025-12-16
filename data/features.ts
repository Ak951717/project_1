import {
  Zap,
  Shield,
  Users,
  BarChart,
  Cloud,
  Lock,
  Smartphone,
  Globe,
  LucideIcon,
} from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const features: Feature[] = [
  {
    id: 'lightning-fast',
    title: 'Lightning Fast',
    description:
      'Experience blazing fast performance with our optimized infrastructure. Load times under 100ms guaranteed.',
    icon: Zap,
  },
  {
    id: 'secure',
    title: 'Enterprise Security',
    description:
      'Bank-level encryption and security protocols to keep your data safe. SOC 2 Type II certified.',
    icon: Shield,
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    description:
      'Work together seamlessly with real-time collaboration tools. Share, comment, and create together.',
    icon: Users,
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    description:
      'Get deep insights with our powerful analytics dashboard. Make data-driven decisions with confidence.',
    icon: BarChart,
  },
  {
    id: 'cloud-sync',
    title: 'Cloud Sync',
    description:
      'Automatic cloud synchronization across all your devices. Access your work anywhere, anytime.',
    icon: Cloud,
  },
  {
    id: 'privacy',
    title: 'Privacy First',
    description:
      'Your data belongs to you. We never sell or share your information with third parties.',
    icon: Lock,
  },
  {
    id: 'mobile-ready',
    title: 'Mobile Ready',
    description:
      'Native mobile apps for iOS and Android. Full feature parity with desktop experience.',
    icon: Smartphone,
  },
  {
    id: 'global-cdn',
    title: 'Global CDN',
    description:
      'Content delivered from edge locations worldwide. Fast access no matter where you are.',
    icon: Globe,
  },
];
