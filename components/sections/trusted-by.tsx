'use client';

import * as React from 'react';
import { trustedCompanies } from '@/data/companies';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TrustedBy() {
  const sectionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trusted-logo', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="py-16 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Trusted by industry leaders
        </p>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {trustedCompanies.map((company) => (
            <div
              key={company.name}
              className="trusted-logo flex items-center justify-center"
            >
              <div className="flex h-16 w-full items-center justify-center rounded-lg border bg-background p-4 transition-all hover:border-primary/50 hover:shadow-md">
                <span className="text-xl font-bold text-muted-foreground">
                  {company.logo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
