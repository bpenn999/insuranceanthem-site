// ─────────────────────────────────────────────────────────────────────────────
//  adattr — the ad trail of a lead (Hyros-lite). Canonical copy lives in
//  ~/Documents/GitHub/ad-attribution/site-lib/adattr.ts; each site repo carries
//  an identical copy. Edit there, copy out.
//
//  Browser side (AD_ATTR_SNIPPET, inlined on every page): on a landing URL with
//  fbclid / utm_* / ad_id / adset_id / campaign_id, keep them first-touch in a
//  first-party cookie `adattr_v1` (session-only unless the site passes a
//  max-age). A Meta click (fbclid) replaces a first touch that had none. Every
//  same-origin POST to /api/lead carries the cookie, so no form changes.
//
//  Server side (/api/lead):
//    readAdAttr(cookieHeader, fields)  → the trail (cookie, then _fbc/_fbp, then body fields)
//    adAttrNote(a)                     → one "ATTR: …" line for the X note
//    xCustomFields(a)                  → contact.custom_fields for the X webhook
//    reportAdLead(env, …)              → POST to the ad-attribution Worker (hashed em/ph only)
//
//  Nothing about the person is stored here except SHA-256 hashes of the
//  normalized email/phone (Meta's own rule), sent only to Brian's Worker.
// ─────────────────────────────────────────────────────────────────────────────

export const AD_COOKIE = 'adattr_v1';
const KEYS = ['fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ad_id', 'adset_id', 'campaign_id'] as const;

export interface AdAttr {
  fbclid?: string; fbc?: string; fbp?: string;
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_content?: string; utm_term?: string;
  ad_id?: string; adset_id?: string; campaign_id?: string;
  landing?: string; first_seen?: string;
}

/**
 * The browser half, as a string to inline in a <script>. `skipIf` is a JS
 * expression that is true when the visitor declined ad tracking; `maxAge` is
 * a JS expression giving seconds to persist (0 = session cookie).
 */
export function adAttrSnippet(skipIf = 'false', maxAge = '0'): string {
  return `(function(){try{var K='${AD_COOKIE}',sec=location.protocol==='https:'?'; Secure':'';
if(${skipIf}){document.cookie=K+'=; Path=/; Max-Age=0'+sec;return}
var q=new URLSearchParams(location.search),f={},n=0;
${JSON.stringify(KEYS)}.forEach(function(k){var v=q.get(k);if(v){f[k]=v.slice(0,300);n++}});
if(!n)return;var m=document.cookie.match(/(?:^|; )${AD_COOKIE}=([^;]*)/),c=null;
try{c=m&&JSON.parse(decodeURIComponent(m[1]))}catch(e){}
if(c&&(c.fbclid||!f.fbclid))return;
if(f.fbclid)f.fbc='fb.1.'+Date.now()+'.'+f.fbclid;
f.landing=location.pathname.slice(0,200);f.first_seen=new Date().toISOString();
var a=+(${maxAge})||0;document.cookie=K+'='+encodeURIComponent(JSON.stringify(f))+'; Path=/; SameSite=Lax'+sec+(a?'; Max-Age='+a:'');
}catch(e){}})();`;
}

const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
function cookie(header: string, name: string): string {
  const m = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch { return m[1]; }
}

/** Cookie first (first touch), then Meta's own _fbc/_fbp cookies, then fields the form sent. */
export function readAdAttr(cookieHeader: string | null | undefined, fields: Record<string, string> = {}): AdAttr {
  const h = cookieHeader || '';
  let c: Record<string, unknown> = {};
  try { const raw = cookie(h, AD_COOKIE); if (raw) c = JSON.parse(raw) || {}; } catch { c = {}; }
  const a: AdAttr = {};
  for (const k of KEYS) { const v = clip(c[k], 300) || clip(fields[k], 300); if (v) a[k] = v; }
  for (const k of ['ad_id', 'adset_id', 'campaign_id'] as const) if (a[k] && !/^\d{5,25}$/.test(a[k]!)) delete a[k];
  const fbc = clip(c.fbc, 600) || clip(cookie(h, '_fbc'), 600) || clip(fields.fbc, 600);
  if (/^fb\.\d\.\d{10,13}\./.test(fbc)) a.fbc = fbc;
  else if (a.fbclid) a.fbc = `fb.1.${Date.now()}.${a.fbclid}`;
  const fbp = clip(cookie(h, '_fbp'), 120) || clip(fields.fbp, 120);
  if (/^fb\.\d\.\d+\.\d+$/.test(fbp)) a.fbp = fbp;
  const landing = clip(c.landing, 200); if (landing.startsWith('/')) a.landing = landing;
  const seen = clip(c.first_seen, 40); if (!Number.isNaN(Date.parse(seen))) a.first_seen = seen;
  return a;
}

export const hasAdTrail = (a: AdAttr) =>
  !!(a.fbclid || a.fbc || a.utm_source || a.utm_medium || a.utm_campaign || a.utm_content || a.ad_id || a.adset_id || a.campaign_id);

/** "ATTR: src=facebook/paid | camp=… | content=… | ad=… adset=… cid=… | fbclid=IwAR1a2b…(fbc) | fbp" */
export function adAttrNote(a: AdAttr): string {
  if (!hasAdTrail(a) && !a.fbp) return 'ATTR: none (no ad click id or utm tags)';
  const parts: string[] = [];
  if (a.utm_source || a.utm_medium) parts.push(`src=${a.utm_source || '?'}/${a.utm_medium || '?'}`);
  if (a.utm_campaign) parts.push(`camp=${a.utm_campaign.slice(0, 80)}`);
  if (a.utm_content) parts.push(`content=${a.utm_content.slice(0, 80)}`);
  if (a.utm_term) parts.push(`term=${a.utm_term.slice(0, 60)}`);
  const ids = [a.ad_id && `ad=${a.ad_id}`, a.adset_id && `adset=${a.adset_id}`, a.campaign_id && `cid=${a.campaign_id}`].filter(Boolean);
  if (ids.length) parts.push(ids.join(' '));
  if (a.fbclid) parts.push(`fbclid=${a.fbclid.slice(0, 14)}…`);
  else if (a.fbc) parts.push('fbc=yes');
  if (a.fbp) parts.push('fbp=yes');
  if (a.landing) parts.push(`landed=${a.landing.slice(0, 60)}`);
  return `ATTR: ${parts.join(' | ')}`;
}

/** X webhook contact.custom_fields. Saved only for keys that exist as X custom fields; others are ignored by X. */
export function xCustomFields(a: AdAttr): Record<string, string> {
  const out: Record<string, string> = {};
  const map: [keyof AdAttr, string][] = [['fbclid', 'fbclid'], ['fbc', 'fbc'], ['utm_source', 'utm_source'], ['utm_medium', 'utm_medium'],
    ['utm_campaign', 'utm_campaign'], ['utm_content', 'utm_content'], ['utm_term', 'utm_term'], ['ad_id', 'fb_ad_id'],
    ['adset_id', 'fb_adset_id'], ['campaign_id', 'fb_campaign_id']];
  for (const [k, x] of map) if (a[k]) out[x] = String(a[k]).slice(0, 300);
  return out;
}

async function sha256(s: string): Promise<string> {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
/** Meta normalization: email trimmed + lowercased; phone digits with country code (US = 1). */
export async function hashEmail(email: string): Promise<string | null> {
  const e = String(email || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? sha256(e) : null;
}
export async function hashPhone(phone: string): Promise<string | null> {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.length === 10) d = `1${d}`;
  return d.length === 11 && d.startsWith('1') ? sha256(d) : null;
}

/** Pull a contact id out of whatever the X webhook answered, if it said one. */
export function xContactIdFrom(body: unknown): string {
  const b = (body || {}) as Record<string, any>;
  const v = b.contact_id || b.contactId || b.contact?.id || b.data?.contact_id || b.data?.contact?.id || b.result?.contact_id;
  return typeof v === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(v) ? v : '';
}

/** Test submissions (fake 555-01xx phones, @example.* emails, "test" in the name) stay out of every count. */
export function looksLikeTest(l: { email?: string; phone?: string; name?: string }): boolean {
  const d = String(l.phone || '').replace(/\D/g, '').slice(-10);
  return /@example\./i.test(l.email || '') || /^\d{3}55501\d{2}$/.test(d) || /^0{10}$/.test(d) || /\b(test|smoke)\b/i.test(l.name || '');
}

export interface AttrEnv { ATTR_URL?: string; ATTR_KEY?: string }

/** Report one lead to the ledger. Never throws; unset secrets = off. */
export async function reportAdLead(env: AttrEnv, lead: {
  site: string; form?: string; email?: string; phone?: string; name?: string; attr: AdAttr; x_contact_id?: string; test?: boolean;
}): Promise<boolean> {
  if (!env?.ATTR_URL || !env?.ATTR_KEY) return false;
  try {
    const [em_hash, ph_hash] = await Promise.all([hashEmail(lead.email || ''), hashPhone(lead.phone || '')]);
    if (!em_hash && !ph_hash) return false;
    const r = await fetch(env.ATTR_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-attr-key': env.ATTR_KEY },
      body: JSON.stringify({ site: lead.site, form: lead.form, em_hash, ph_hash, x_contact_id: lead.x_contact_id || undefined, test: lead.test || looksLikeTest(lead), ...lead.attr }),
      signal: AbortSignal.timeout(5000),
    });
    return r.ok;
  } catch { return false; }
}
