"use client";

import ParallaxMark from './ParallaxMark';
import CTAButton from './CTAButton';

/**
 * Hero
 * Purpose: Above-the-fold intro with headline, subhead, and primary CTA.
 * Props:
 * - brand: { logoMark }
 * - hero: { headline, subhead, primaryCta }
 * - calendlyUrl: string
 */
export default function Hero({ brand, hero, calendlyUrl }: { brand: { logoMark: string }; hero: { headline: string; subhead: string; primaryCta: string }; calendlyUrl: string }) {
  return (
    <section className="container py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-center">
      <div className="text-center md:text-left">
        <p className="text-sm uppercase tracking-wide text-gold-300/90 mb-3">A friendly business owner network & podcast.</p>
        <h1 className="font-heading text-4xl md:text-6xl leading-tight mb-4">{hero.headline}</h1>
        <p className="text-lg md:text-xl opacity-90 mb-8 max-w-prose md:max-w-xl md:mx-0 mx-auto">{hero.subhead}</p>
        <div className="flex items-center gap-4 justify-center md:justify-start">
          <CTAButton href="#calendly">{hero.primaryCta}</CTAButton>
          {calendlyUrl && (
            <a href={calendlyUrl} className="opacity-80 hover:opacity-100 underline focus-ring"></a>
          )}
        </div>
      </div>
      <div className="justify-self-center w-full flex items-center justify-center">
        <div className="gold-glow rounded-2xl p-6 md:p-10 max-w-sm md:max-w-md">
          <ParallaxMark src="/logos/ghbn-lockup.png" alt="Gold Hearts Business Network" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
} 