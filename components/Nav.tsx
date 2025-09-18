"use client";

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import CTAButton from './CTAButton';

/**
 * Nav
 * Purpose: Sticky top navigation with logo, anchor links, and primary CTA to Calendly.
 * Props:
 * - brand: { name, logoMark }
 */
export default function Nav({ brand }: { brand: { name: string; logoMark: string } }) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const handler = () => setOpen(false);
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ink-900/70 border-b border-yellow-200/10">
      <nav className="container h-16 flex items-center justify-between" aria-label="Main">
        <Link href="#" className="flex items-center gap-3 focus-ring">
          <Image src="/logos/ghbn-horizontal.png" alt={`${brand.name} logo`} width={600} height={150} className="h-12 md:h-16 w-auto" priority />
          <span className="sr-only">Gold Hearts</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <a href="#about" className="opacity-90 hover:opacity-100 focus-ring">About</a>
          <a href="#how" className="opacity-90 hover:opacity-100 focus-ring">How it works</a>
          <a href="#testimonials" className="opacity-90 hover:opacity-100 focus-ring">Testimonials</a>
          <a href="#contact" className="opacity-90 hover:opacity-100 focus-ring">Contact</a>
          <CTAButton href="#calendly">Book a Conversation</CTAButton>
        </div>
        <button aria-label="Open menu" className="md:hidden focus-ring p-2 rounded-lg" onClick={() => setOpen(true)}>
          <span className="sr-only">Open menu</span>
          <div aria-hidden className="w-6 h-0.5 bg-paper-50 mb-1"></div>
          <div aria-hidden className="w-6 h-0.5 bg-paper-50 mb-1"></div>
          <div aria-hidden className="w-6 h-0.5 bg-paper-50"></div>
        </button>
      </nav>
      {open && (
        <div role="dialog" aria-modal className="md:hidden fixed inset-0 bg-ink-900/80 backdrop-blur-sm">
          <div className="absolute right-3 top-3">
            <button aria-label="Close menu" className="p-2 rounded-lg focus-ring" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="container pt-20 pb-8 flex flex-col gap-6 text-lg">
            <a href="#about" onClick={() => setOpen(false)} className="focus-ring">About</a>
            <a href="#how" onClick={() => setOpen(false)} className="focus-ring">How it works</a>
            <a href="#testimonials" onClick={() => setOpen(false)} className="focus-ring">Testimonials</a>
            <a href="#contact" onClick={() => setOpen(false)} className="focus-ring">Contact</a>
            <CTAButton href="#calendly">Book a Conversation</CTAButton>
          </div>
        </div>
      )}
    </header>
  );
} 