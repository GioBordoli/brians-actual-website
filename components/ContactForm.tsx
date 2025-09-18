"use client";

import React from 'react';

/**
 * ContactForm
 * Purpose: Minimal contact form that posts to internal API (n8n proxy) and shows status.
 * Props:
 * - contact: { title, emailTo, success, error }
 */
export default function ContactForm({ contact }: { contact: { title: string; emailTo: string; success: string; error: string } }) {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError(null);

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      message: String(fd.get('message') || ''),
      website: '', // honeypot
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setError(err?.message || contact.error);
      setStatus('error');
    }
  }

  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="font-heading text-3xl md:text-4xl mb-4">{contact.title}</h2>
      <form onSubmit={onSubmit} className="grid gap-4">
        <label className="grid gap-1 text-left">
          <span className="text-sm opacity-80">Name</span>
          <input name="name" required className="bg-ink-800 rounded-xl px-3 py-2 ring-1 ring-yellow-200/20 focus-ring" />
        </label>
        <label className="grid gap-1 text-left">
          <span className="text-sm opacity-80">Email</span>
          <input name="email" type="email" required className="bg-ink-800 rounded-xl px-3 py-2 ring-1 ring-yellow-200/20 focus-ring" />
        </label>
        <label className="grid gap-1 text-left">
          <span className="text-sm opacity-80">Message</span>
          <textarea name="message" required rows={5} className="bg-ink-800 rounded-xl px-3 py-2 ring-1 ring-yellow-200/20 focus-ring" />
        </label>
        {/* Honeypot */}
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
        <div className="flex justify-center">
          <button type="submit" className="button-gold" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending…' : 'Send'}
          </button>
        </div>
      </form>
      {status === 'success' && <p role="status" className="mt-3 text-gold-300">{contact.success}</p>}
      {status === 'error' && <p role="alert" className="mt-3 text-red-300">{error || contact.error}</p>}
    </div>
  );
} 