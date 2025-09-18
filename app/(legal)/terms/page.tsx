import { loadSiteContent } from '@/lib/content';

export default function TermsPage() {
  const content = loadSiteContent();
  const { legal } = content;
  return (
    <main className="container py-16 md:py-24">
      <h1 className="font-heading text-4xl md:text-5xl mb-6">Terms of Use</h1>
      <p className="opacity-90 mb-4">Effective date: {legal.effectiveDate}</p>
      <p className="opacity-90 mb-8">Company: {legal.company}</p>
      <div className="prose prose-invert max-w-none">
        <p>This site is provided as-is for informational purposes. No guarantees or warranties are made. By booking a conversation, you agree to be respectful and understand that no professional advice is being provided. Any links to third-party sites are not endorsements.</p>
        <p>These terms may change over time. Continued use constitutes acceptance of updated terms.</p>
      </div>
    </main>
  );
} 