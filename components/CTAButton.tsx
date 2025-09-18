"use client";

import Link from 'next/link';
import React from 'react';

/**
 * CTAButton
 * Purpose: Primary/secondary action button with gold shimmer hover and accessible focus ring.
 * Props:
 * - href: string | '#calendly' anchor
 * - children: ReactNode label
 * - className?: string for extra styles
 */
export default function CTAButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const isExternal = href.startsWith('http');
  const classes = `button-gold focus-ring ${className ?? ''}`;
  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
} 