import { loadSiteContent } from '@/lib/content';

export default function PrivacyPage() {
  const content = loadSiteContent();
  const { legal } = content;
  return (
    <main className="container py-16 md:py-24">
      <h1 className="font-heading text-4xl md:text-5xl mb-6">Privacy Policy</h1>
      <p className="opacity-90 mb-4">Effective date: {legal.effectiveDate}</p>
      <p className="opacity-90 mb-4">Company: {legal.company}</p>
      {legal.address && <p className="opacity-90 mb-4">Address: {legal.address}</p>}
      {legal.email && (
        <p className="opacity-90 mb-8">
          Contact: <a className="underline focus-ring" href={`mailto:${legal.email}`}>{legal.email}</a>
        </p>
      )}
      <div className="prose prose-invert max-w-none">
        <p>We collect only what is necessary to provide our services (e.g., your name and email if you reach out). We do not sell your data. Cookies may be used for basic functionality and scheduling embeds (Calendly). By using this site, you agree to their respective policies.</p>
        <p>If you have concerns or would like your information deleted, contact us at the email above.</p>
      </div>
    </main>
  );
} 