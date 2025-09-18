"use client";

import React from 'react';
import CTAButton from './CTAButton';

/**
 * CalendlyBlock
 * Purpose: Button that links to Calendly (no embed) with title and reassurance copy.
 * Props:
 * - title: string
 * - text: string
 * - url: string
 */
export default function CalendlyBlock({ title, text, url }: { title: string; text: string; url: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-heading text-3xl md:text-4xl mb-2">{title}</h2>
      <p className="opacity-85 mb-6">{text}</p>
      <CTAButton href={url}>Open Calendly</CTAButton>
    </div>
  );
} 