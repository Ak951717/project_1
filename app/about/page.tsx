import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Heart, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Nexus',
  description:
    'Learn about our mission to help teams collaborate better and build amazing products together.',
};

const values = [
  {
    icon: Users,
    title: 'Customer First',
    description:
      'We put our customers at the heart of everything we do. Your success is our success.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description:
      'We constantly push boundaries to create better tools and experiences for our users.',
  },
  {
    icon: Heart,
    title: 'Transparency',
    description:
      'We believe in honest communication and building trust through transparency.',
  },
  {
    icon: Zap,
    title: 'Excellence',
    description:
      'We strive for excellence in every detail, from code quality to customer support.',
  },
];

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Co-founder',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Michael Chen',
    role: 'CTO & Co-founder',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Design',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'David Martinez',
    role: 'Head of Engineering',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const stats = [
  { label: 'Team Members', value: '50+' },
  { label: 'Countries', value: '15+' },
  { label: 'Active Users', value: '10k+' },
  { label: 'Years of Experience', value: '25+' },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4">About Us</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Building the future of collaboration
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are on a mission to help teams work better together and build
            amazing products that make a difference.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-24">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-4">Our Story</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
            <p>
              Nexus was founded in 2020 by a team of engineers and designers who
              were frustrated with the existing collaboration tools. We believed
              there had to be a better way for teams to work together.
            </p>
            <p>
              What started as a side project quickly grew into a platform used
              by thousands of teams worldwide. Today, we are proud to help
              organizations of all sizes collaborate better and ship faster.
            </p>
            <p>
              We are building more than just software. We are building a
              community of makers, creators, and innovators who believe in the
              power of collaboration.
            </p>
          </div>
        </div>

        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title}>
                  <CardContent className="pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            Meet Our Leadership
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-square object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-muted/50 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We are always looking for talented individuals who share our
            passion for building great products.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            View Open Positions
          </a>
        </div>
      </div>
    </div>
  );
}
