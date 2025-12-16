import { Hero } from '@/components/sections/hero';
import { TrustedBy } from '@/components/sections/trusted-by';
import { FeaturesGrid } from '@/components/sections/features-grid';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Testimonials } from '@/components/sections/testimonials';
import { PricingPreview } from '@/components/sections/pricing-preview';
import { CTA } from '@/components/sections/cta';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <FeaturesGrid />
      <HowItWorks />
      <Testimonials />
      <PricingPreview />
      <CTA />
    </>
  );
}
