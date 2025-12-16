'use client';

import * as React from 'react';
import { UserPlus, Settings, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Create Your Account',
    description:
      'Sign up in seconds and invite your team. No credit card required for the free trial.',
    icon: UserPlus,
  },
  {
    id: 2,
    title: 'Customize Your Workspace',
    description:
      'Set up your projects, workflows, and integrations exactly how you need them.',
    icon: Settings,
  },
  {
    id: 3,
    title: 'Launch and Collaborate',
    description:
      'Start working together seamlessly with real-time updates and powerful tools.',
    icon: Rocket,
  },
];

export function HowItWorks() {
  const sectionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.step-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get started in three simple steps
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="step-item relative flex flex-col items-center text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-6">
                  <Icon className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {step.id < steps.length && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
