import { ImageResponse } from 'next/og';
import site from '@/content/site.json';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { brand, hero } = site as any;
  const origin = new URL(request.url).origin;
  const logoUrl = `${origin}${brand.logoLockup}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '64px',
          background: '#0C0C0C',
          color: '#F7F5EF',
          fontFamily: 'serif',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl} alt="Lockup" width={200} height={200} style={{ marginBottom: 24 }} />
        <div style={{ fontSize: 56, lineHeight: 1.1 }}>{hero.headline}</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
} 