"use client";

import Image from 'next/image';
import React from 'react';
import CTAButton from './CTAButton';

/**
 * About
 * Purpose: Personal intro for Brian with portrait, text, and values bullets.
 * Props:
 * - about: { title, text, photo?, bullets?, secondaryCta? }
 */
export default function About({ about }: { about: { title: string; text: string; photo?: string; bullets?: string[]; secondaryCta?: string } }) {
  const [showImage, setShowImage] = React.useState(Boolean(about.photo));
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-center">
      <div className="justify-self-center">
        {showImage ? (
          <Image
            src={about.photo!}
            alt="Portrait of Brian"
            width={360}
            height={360}
            onError={() => setShowImage(false)}
            className="rounded-2xl ring-1 ring-yellow-200/20 gold-glow object-cover w-56 h-56 md:w-72 md:h-72"
          />
        ) : (
          <div aria-hidden className="rounded-2xl ring-1 ring-yellow-200/20 gold-glow w-56 h-56 md:w-72 md:h-72 flex items-center justify-center text-gold-500">🙂</div>
        )}
      </div>
      <div className="text-center md:text-left">
        <h2 className="font-heading text-3xl md:text-4xl mb-4">{about.title}</h2>
        <p className="opacity-90 mb-6 max-w-prose md:max-w-xl md:mx-0 mx-auto">{about.text}</p>
        {about.bullets && about.bullets.length > 0 && (
          <ul className="grid gap-2 mb-6 md:mx-0 mx-auto w-fit md:w-auto text-left">
            {about.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2"><span aria-hidden className="text-gold-500">✴</span><span>{b}</span></li>
            ))}
          </ul>
        )}
        <div className="flex justify-center md:justify-start">
          <CTAButton href="#contact">{about.secondaryCta ?? 'Send a note'}</CTAButton>
        </div>
      </div>
    </div>
  );
} 