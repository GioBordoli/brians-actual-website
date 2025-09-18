/**
 * Testimonials
 * Purpose: Social proof via quotes. Cards with subtle lift and serif accents.
 * Props:
 * - items: Array<{ quote, author? }>
 */
export default function Testimonials({ items }: { items: Array<{ quote: string; author?: string }> }) {
  return (
    <div className="text-center">
      <h2 className="font-heading text-3xl md:text-4xl mb-8">What folks say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((t, i) => (
          <figure key={i} className="card p-6 transition-transform duration-200 hover:scale-[1.01] text-center">
            <blockquote className="font-heading text-xl md:text-2xl leading-snug mb-3">“{t.quote}”</blockquote>
            {t.author && <figcaption className="opacity-80">{t.author}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
} 