import Link from 'next/link';

/**
 * Footer
 * Purpose: Site footer with legal links and credit line.
 * Props:
 * - brand: { name }
 * - legal: { company, email }
 */
export default function Footer({ brand, legal }: { brand: { name: string }; legal: { company: string; email?: string } }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-yellow-200/10 text-center">
      <div className="container py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="opacity-80">
          © {year} {legal.company || brand.name}
        </div>
        <div className="flex items-center gap-4 opacity-90">
          <Link href="/privacy" className="underline focus-ring">Privacy</Link>
          <Link href="/terms" className="underline focus-ring">Terms</Link>
          {legal.email && (
            <a href={`mailto:${legal.email}`} className="underline focus-ring">Contact</a>
          )}
        </div>
        <div className="opacity-60">Built with care by Giorgio.</div>
      </div>
    </footer>
  );
} 