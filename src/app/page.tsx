import React from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { GlobalReachSection } from '@/components/GlobalReachSection';
import { FeaturedMagazinesSection } from '@/components/FeaturedMagazinesSection';
import { ArticlesSection } from '@/components/ArticlesSection';
import { HallOfFameSection } from '@/components/HallOfFameSection';
import { WomenSpotlightSection } from '@/components/WomenSpotlightSection';
import { TrustedLeadersSection } from '@/components/TrustedLeadersSection';
import { PressReleasesSection } from '@/components/PressReleasesSection';
import { MetricsAndBrandsSection } from '@/components/MetricsAndBrands';
import { NewsletterSection } from '@/components/NewsletterSection';
import { Footer } from '@/components/Footer';
import { MotionReveal } from '@/components/MotionReveal';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivoryBg text-ink font-sans">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MotionReveal>
          <GlobalReachSection />
        </MotionReveal>
        <MotionReveal>
          <ArticlesSection />
        </MotionReveal>
        <MotionReveal>
          <FeaturedMagazinesSection />
        </MotionReveal>
        <HallOfFameSection />
        <MotionReveal>
          <WomenSpotlightSection />
        </MotionReveal>
        <TrustedLeadersSection />
        <MotionReveal>
          <PressReleasesSection />
        </MotionReveal>
        <MotionReveal>
          <MetricsAndBrandsSection />
        </MotionReveal>
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
