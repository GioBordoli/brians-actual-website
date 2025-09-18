# Gold Hearts Business Network — One-Pager

A warm, minimal one-page marketing site built with Next.js (App Router), TypeScript, and TailwindCSS. Optimized for Vercel deployment.

## Tech
- Next.js 14 (App Router)
- TypeScript
- TailwindCSS

## Quick start
```bash
pnpm i # or npm i / yarn
pnpm dev
```

## Editing content
All copy and links live in `/content/site.json`. Change values and refresh to see updates.
- Empty URLs hide related UI (e.g., socials, Spotify).
- Calendly URL precedence: `process.env.NEXT_PUBLIC_CALENDLY_URL` → `content.calendly.url`.

## Parallax toggle
Parallax on the hero mark can be disabled via env.
```bash
# .env.local
NEXT_PUBLIC_PARALLAX=true
```
Set to anything else or unset to render static.

## Add Spotify/social links
- Update `podcast.spotifyUrl` in `/content/site.json`. If empty, a “Coming soon ✨” message appears.
- Add any of `socials.instagram|linkedin|twitter` URLs to show their links.

## Accessibility & performance
- Focus-visible rings on all interactive elements
- Skip link at top of page
- Respects `prefers-reduced-motion`
- Calendly embed is keyboard-accessible

## Deployment (Vercel)
1. Push this repo to GitHub
2. Import in Vercel → Framework preset: Next.js (zero config)
3. Add optional env vars:
   - `NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/d/csdy-7cx-tnw`
   - `NEXT_PUBLIC_PARALLAX=true`
4. Deploy

## Replace assets
Place your logo files at:
- `/public/logos/ghbn-mark.png`
- `/public/logos/ghbn-lockup.png`
Add a real `/public/favicon.ico`. 