// ─────────────────────────────────────────────────────────────────────────────
//  Lead profile → GoGuruX (X) contact fields. Added 2026-12-05.
//
//  Brian: "all fields that can be populated need to go there" — so a lead can be
//  quoted straight from the contact. The X inbound webhook saves these contact
//  keys directly (tested 12/5): city, state, county, address, gender,
//  date_of_birth, tobacco_use, insurance, marital_status. Anything else stays in
//  the note only.
//
//  City/state come from the ZIP (api.zippopotam.us), county from the Census
//  geocoder at that ZIP's centre. Only the 5-digit ZIP leaves the Worker. Each
//  call times out at 2.5s and any failure just leaves those fields blank, so a
//  lookup problem can never cost a lead.
// ─────────────────────────────────────────────────────────────────────────────

const PASS = [
  "city", "state", "county", "address", "gender", "date_of_birth",
  "tobacco_use", "insurance", "marital_status",
] as const;

type Fetch = typeof fetch;
const cache = new Map<string, Record<string, string>>();

const s = (v: unknown): string =>
  typeof v === "string" ? v.trim().slice(0, 160) : typeof v === "number" ? String(v) : "";

export async function zipPlace(zip: string, fetchImpl: Fetch = fetch): Promise<Record<string, string>> {
  if (!/^\d{5}$/.test(zip)) return {};
  const hit = cache.get(zip);
  if (hit) return hit;
  const out: Record<string, string> = {};
  try {
    const r = await fetchImpl(`https://api.zippopotam.us/us/${zip}`, { signal: AbortSignal.timeout(2500) });
    if (!r.ok) return out;
    const p = ((await r.json()) as any)?.places?.[0];
    if (!p) return out;
    if (p["place name"]) out.city = String(p["place name"]);
    if (p["state abbreviation"]) out.state = String(p["state abbreviation"]);
    try {
      const u =
        "https://geocoding.geo.census.gov/geocoder/geographies/coordinates" +
        `?x=${encodeURIComponent(p.longitude)}&y=${encodeURIComponent(p.latitude)}` +
        "&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties&format=json";
      const c = await fetchImpl(u, { signal: AbortSignal.timeout(2500) });
      const name = ((await c.json()) as any)?.result?.geographies?.Counties?.[0]?.BASENAME;
      if (name) out.county = String(name);
    } catch { /* county stays blank */ }
  } catch { /* lookup is best-effort */ }
  if (out.city) cache.set(zip, out);
  return out;
}

/** Contact fields for the X webhook's `contact` object, from whatever the form sent. */
export async function leadProfile(raw: Record<string, unknown>, fetchImpl: Fetch = fetch): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const k of PASS) {
    const v = s(raw[k]);
    if (v) out[k] = v;
  }
  if (!out.gender) {
    const g = s(raw.sex);
    if (/^(female|male)$/i.test(g)) out.gender = g[0].toUpperCase() + g.slice(1).toLowerCase();
  }
  if (!out.tobacco_use) {
    const t = s(raw.tobacco);
    if (/^(yes|no)$/i.test(t)) out.tobacco_use = t[0].toUpperCase() + t.slice(1).toLowerCase();
  }
  if (!out.date_of_birth) {
    const d = s(raw.dob) || s(raw.birthdate);
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) out.date_of_birth = d;
  }
  const zip = s(raw.zip).replace(/\D/g, "").slice(0, 5);
  if (zip.length === 5 && !(out.city && out.state && out.county)) {
    const place = await zipPlace(zip, fetchImpl);
    for (const [k, v] of Object.entries(place)) if (!out[k]) out[k] = v;
  }
  return out;
}
