import { NextRequest, NextResponse } from 'next/server';

function sanitizeUrl(u: string | undefined): string {
  if (!u) return '';
  const trimmed = u.trim();
  return trimmed.replace(/^['"]|['"]$/g, '');
}

const PROD_RAW = process.env.N8N_WEBHOOK_URL;
const TEST_RAW = process.env.N8N_WEBHOOK_TEST_URL;
const PROD = sanitizeUrl(PROD_RAW);
const TEST = sanitizeUrl(TEST_RAW);
const TARGET = (process.env.NODE_ENV === 'production' ? PROD : TEST || PROD) || '';

function bad(msg: string, code = 400) {
  return NextResponse.json({ ok: false, error: msg }, { status: code });
}

function isValidAbsoluteUrl(u: string): boolean {
  try {
    const url = new URL(u);
    return Boolean(url.protocol && url.host);
  } catch {
    return false;
  }
}

async function postToN8N(payload: any) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetch(TARGET, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: 'no-store',
      redirect: 'follow',
    });
    if (!res.ok) throw new Error(`n8n ${res.status}`);
    // n8n may reply with non-JSON/empty; ignore body safely
    try {
      return await res.json();
    } catch {
      return {};
    }
  } finally {
    clearTimeout(t);
  }
}

export async function POST(req: NextRequest) {
  if (!isValidAbsoluteUrl(TARGET)) {
    return bad('Webhook URL not configured', 500);
  }

  const contentType = req.headers.get('content-type') || '';
  let body: any = {};
  if (contentType.includes('application/json')) {
    body = await req.json();
  } else if (contentType.includes('application/x-www-form-urlencoded')) {
    const form = await req.formData();
    form.forEach((v, k) => (body[k] = String(v)));
  } else {
    return bad('Unsupported content type');
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();
  const honeypot = String(body.website || '').trim();

  if (honeypot) return bad('Bot detected');
  if (!name || !email || !message) return bad('Missing fields');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Invalid email');

  const payload = { name, email, message };

  try {
    await postToN8N(payload);
  } catch (e1) {
    try {
      await postToN8N(payload);
    } catch {
      return bad('Upstream unavailable', 502);
    }
  }

  return NextResponse.json({ ok: true });
} 