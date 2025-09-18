import Link from 'next/link';

/**
 * PodcastSocials
 * Purpose: Showcase podcast card and social icons if URLs exist; otherwise show coming soon.
 * Props:
 * - podcast: { title, text, spotifyUrl? }
 * - socials: { instagram?, linkedin?, twitter? }
 */
export default function PodcastSocials({ podcast, socials }: { podcast: { title: string; text: string; spotifyUrl?: string }; socials: { instagram?: string; linkedin?: string; twitter?: string } }) {
  const hasSpotify = Boolean(podcast.spotifyUrl);
  const icons = [
    { key: 'instagram', url: socials.instagram, label: 'Instagram' },
    { key: 'linkedin', url: socials.linkedin, label: 'LinkedIn' },
    { key: 'twitter', url: socials.twitter, label: 'Twitter' },
  ].filter((i) => i.url && i.url.length > 0);
  const hasIcons = icons.length > 0;

  const gridClasses = hasIcons
    ? 'grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-center'
    : 'grid grid-cols-1 gap-6 items-stretch text-center';
  const mainCardClasses = hasIcons
    ? 'md:col-span-2 card p-6 flex flex-col justify-between'
    : 'card p-6 flex flex-col justify-between max-w-3xl mx-auto w-full';

  return (
    <div className={gridClasses}>
      <div className={mainCardClasses}>
        <div>
          <h2 className="font-heading text-3xl md:text-4xl mb-2">{podcast.title}</h2>
          <p className="opacity-90 mb-4">{podcast.text}</p>
        </div>
        <div className="flex justify-center">
          {hasSpotify ? (
            <Link href={podcast.spotifyUrl!} className="underline focus-ring w-fit">Listen on Spotify</Link>
          ) : (
            <span className="opacity-70">Coming soon ✨</span>
          )}
        </div>
      </div>
      {hasIcons && (
        <div className="card p-6">
          <h3 className="font-semibold mb-3">Find us online</h3>
          <div className="flex gap-4 justify-center">
            {icons.map((i) => (
              <a key={i.key} href={i.url} aria-label={i.label} className="focus-ring underline">
                {i.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 