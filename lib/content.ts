import fs from 'node:fs';
import path from 'node:path';

export type SiteContent = {
  brand: { name: string; tagline: string; logoMark: string; logoLockup: string };
  seo: { title: string; description: string; ogImage: string };
  hero: { headline: string; subhead: string; primaryCta: string };
  howItWorks: Array<{ title: string; text: string }>;
  about: { title: string; text: string; photo?: string; bullets?: string[]; secondaryCta?: string };
  testimonials?: Array<{ quote: string; author?: string }>;
  calendly: { title: string; text: string; url?: string };
  podcast: { title: string; text: string; spotifyUrl?: string };
  socials: { instagram?: string; linkedin?: string; twitter?: string };
  contact: { title: string; emailTo: string; success: string; error: string };
  legal: { company: string; address?: string; email?: string; effectiveDate?: string };
};

const defaultContent: SiteContent = {
  brand: {
    name: 'Gold Hearts Business Network LLC',
    tagline: 'Friendly intros and real conversations for business owners.',
    logoMark: '/logos/ghbn-mark.png',
    logoLockup: '/logos/ghbn-lockup.png',
  },
  seo: {
    title: 'Gold Hearts Business Network — Where good people grow good businesses',
    description:
      'A warm, practical network for newer business owners. Book a friendly chat or share your story on the Showcase podcast.',
    ogImage: '/logos/ghbn-lockup.png',
  },
  hero: {
    headline: 'Where good people grow good businesses—together.',
    subhead:
      'Join a warm, practical network and (optionally) share your story on the Showcase podcast.',
    primaryCta: 'Book a Conversation',
  },
  howItWorks: [
    { title: 'Say hello', text: 'Pick a time that works. We’ll keep it light and useful.' },
    { title: 'Share your story', text: 'If it’s a fit, hop on the Showcase—free exposure for your business.' },
    { title: 'Stay connected', text: 'Get intros, ideas, and momentum with fellow owners.' },
  ],
  about: {
    title: "Hey, I'm Brian.",
    text:
      'I’m building a friendly space for newer business owners (1–3 years in, 1–2 teammates) to connect, swap lessons, and get genuine support—without the corporate vibe.',
    photo: '/images/brian.jpg',
    bullets: ['Warm intros, not pitches', 'Local roots, open doors', 'Showcase stories, not jargon'],
    secondaryCta: 'Send a note',
  },
  testimonials: [
    { quote: 'Felt like chatting with a friend who actually gets it.', author: '— A. Owner' },
    { quote: 'Simple, generous, zero fluff. Book the chat.', author: '— M. Founder' },
    { quote: 'Connecting with Brian was a game changer for my business. He’s genuine, helpful, and a great listener.', author: '— Giorgio Bordoli' },
  ],
  calendly: {
    title: 'Let’s talk',
    text: 'Pick a slot below—short, friendly, no pressure.',
    url: 'https://calendly.com/d/csdy-7cx-tnw',
  },
  podcast: {
    title: 'The Showcase Podcast',
    text: 'Real conversations with owners building with heart.',
    spotifyUrl: '',
  },
  socials: { instagram: '', linkedin: '', twitter: '' },
  contact: {
    title: 'More of an email kinda person?',
    emailTo: 'hello@example.com',
    success: 'Thanks! I’ll get back to you soon.',
    error: 'Something went wrong. Try emailing directly.',
  },
  legal: { company: 'Gold Hearts Business Network LLC', address: '', email: 'hello@example.com', effectiveDate: '2025-09-10' },
};

export function loadSiteContent(): SiteContent {
  try {
    const contentPath = path.join(process.cwd(), 'content', 'site.json');
    const json = fs.readFileSync(contentPath, 'utf-8');
    const parsed = JSON.parse(json) as Partial<SiteContent>;
    const merged: SiteContent = {
      ...defaultContent,
      ...parsed,
      brand: { ...defaultContent.brand, ...(parsed.brand ?? {}) },
      seo: { ...defaultContent.seo, ...(parsed.seo ?? {}) },
      hero: { ...defaultContent.hero, ...(parsed.hero ?? {}) },
      about: { ...defaultContent.about, ...(parsed.about ?? {}) },
      calendly: { ...defaultContent.calendly, ...(parsed.calendly ?? {}) },
      podcast: { ...defaultContent.podcast, ...(parsed.podcast ?? {}) },
      socials: { ...defaultContent.socials, ...(parsed.socials ?? {}) },
      contact: { ...defaultContent.contact, ...(parsed.contact ?? {}) },
      legal: { ...defaultContent.legal, ...(parsed.legal ?? {}) },
    };

    // Env precedence for Calendly
    const envCalendly = process.env.NEXT_PUBLIC_CALENDLY_URL;
    if (envCalendly && envCalendly.trim().length > 0) {
      merged.calendly.url = envCalendly.trim();
    }
    return merged;
  } catch (e) {
    // Fallback to defaults if file missing or invalid
    const envCalendly = process.env.NEXT_PUBLIC_CALENDLY_URL;
    if (envCalendly && envCalendly.trim().length > 0) {
      defaultContent.calendly.url = envCalendly.trim();
    }
    return defaultContent;
  }
} 