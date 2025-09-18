/**
 * Steps
 * Purpose: Display 3-step explanation for how it works, using small cards.
 * Props:
 * - items: Array<{ title, text }>
 */
export default function Steps({ items }: { items: Array<{ title: string; text: string }> }) {
  return (
    <div>
      <h2 className="font-heading text-3xl md:text-4xl mb-8">How it works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((step, i) => (
          <div key={i} className="card p-6 transition-transform duration-200 hover:scale-[1.01]">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl gold-gradient gold-glow flex items-center justify-center shrink-0" aria-hidden>
                <span className="text-ink-900 font-semibold">{i + 1}</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">{step.title}</h3>
                <p className="opacity-90 text-sm">{step.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 