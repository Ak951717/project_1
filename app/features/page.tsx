import type { Metadata } from 'next';
import { features } from '@/data/features';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Features - Nexus',
  description:
    'Discover all the powerful features that make Nexus the best choice for team collaboration and project management.',
};

const categories = [
  {
    id: 'all',
    label: 'All Features',
    features: features,
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    features: features.slice(0, 3),
  },
  {
    id: 'security',
    label: 'Security',
    features: features.slice(3, 6),
  },
  {
    id: 'productivity',
    label: 'Productivity',
    features: features.slice(6),
  },
];

export default function FeaturesPage() {
  return (
    <div className="pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4">Features</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Everything you need to succeed
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help your team collaborate better,
            work smarter, and achieve more together.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto mb-12 grid-cols-4">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <Card key={feature.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                          <Icon className="h-7 w-7 text-primary" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-24 rounded-3xl bg-muted/50 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Want to see it in action?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a personalized demo with our team to see how Nexus can
            transform the way your team works.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Request a Demo
          </a>
        </div>
      </div>
    </div>
  );
}
