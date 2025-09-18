"use client";

import Image from 'next/image';
import React from 'react';

/**
 * ParallaxMark
 * Purpose: Gently parallax the gold mark based on scroll position. Respects prefers-reduced-motion and env toggle.
 * Props:
 * - src: image path
 * - alt: string alt text
 * - className?: additional classes applied to the image
 */
export default function ParallaxMark({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    const enabled = typeof window !== 'undefined' && process.env.NEXT_PUBLIC_PARALLAX === 'true';
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ref.current || !enabled || reduce) return;

    let raf = 0;
    const onScroll = () => {
      if (!ref.current) return;
      const y = window.scrollY || 0;
      const translate = Math.min(12, y * 0.06);
      const scale = 1.02;
      ref.current.style.transform = `translateY(${translate}px) scale(${scale})`;
    };
    const loop = () => {
      onScroll();
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={ref} aria-hidden className="relative">
      <Image
        src={src}
        alt={alt}
        width={640}
        height={200}
        className={`h-24 md:h-32 lg:h-36 w-auto max-w-xs sm:max-w-sm object-contain ${className ?? ''}`}
        priority
      />
    </div>
  );
} 