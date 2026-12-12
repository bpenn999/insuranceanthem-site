/**
 * 602 Medicare — single source of truth.
 *
 * Change `PHONE_RAW` below and every phone number, tel: link, schema entry and
 * footer across the whole site updates with it. Nothing else needs touching.
 * Same pattern for email, NPN and address.
 */

/** The real line, live since 2026-08-05. Digits only — every format derives. */
const PHONE_RAW = '6028446002';

function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export const site = {
  /**
   * Agency identity. Named for the 602 — the area code the whole Phoenix metro
   * still calls itself by, whatever the overlay says. TWO WORDS, with a space (Brian 12/9/26, matches the 602 MEDICARE trademark): it is
   * "602 Medicare" in running copy, in schema and in the <title> tag.
   */
  name: '602 Medicare',
  legalName: '602 Medicare',
  /**
   * The registered entity behind the brand. 602 Medicare is a DBA, not a
   * corporation, so the footer copyright has to name the company that actually
   * holds it — "© 602 Medicare, a DBA of Kenztara INC". Keep the spelling
   * "Kenztara INC" exactly: that is how it is registered, capital INC and no
   * full stop.
   */
  parentCompany: 'Kenztara INC',
  /**
   * The wordmark lockup, split for the two-tone rendering in the header, the
   * footer band and scripts/og-card.html. It is deliberately NOT derived from
   * `name` by splitting on whitespace — the name has none. Both halves set tight
   * against each other with no letter-space between them.
   */
  wordmark: {
    /** Accent half — --red on light grounds, --red-lift on navy. */
    mark: '602',
    /** Primary half — --navy on light grounds, white on navy. */
    product: 'Medicare',
  },
  /**
   * The trademark symbol, shown ONLY on the header wordmark and in the footer
   * trademark notice — never in running copy, <title>, meta or schema.
   * 602 MEDICARE is USPTO SN 99163181 (Kenztara INC, class 36). The Statement
   * of Use was ordered 11/16/2026; until the registration certificate ISSUES this
   * must stay '™'. Using '®' before registration is illegal (15 U.S.C. §1111
   * misuse) and can sink the registration. Flip to '®' the day it registers.
   */
  trademarkSymbol: '™',
  /**
   * The positioning line. Two jobs at once: it names the office (Anthem, which
   * is where appointments and the LocalBusiness address actually are) and the
   * reach (Phoenix metro). Keep both halves whenever this is reworded — dropping
   * the office turns a local business into a call center, and dropping the metro
   * shrinks the brand back to the market it just outgrew.
   */
  tagline:
    'Phoenix-metro Medicare guidance — office in Anthem. Serving Anthem, Cave Creek, Carefree, Scottsdale, Glendale, Peoria, North Phoenix & the Valley.',
  description:
    'Phoenix-metro Medicare guidance from an office in Anthem. Serving Anthem, Cave Creek, Carefree, Scottsdale, Glendale, Peoria, North Phoenix & the Valley. Medicare Advantage, Medicare Supplement and Part D, plus the coverage that fills the gaps around them — explained plainly by a licensed local advisor with 22+ years of experience.',

  /** Canonical origin — every absolute URL, og:url and schema @id derives from this. */
  origin: 'https://602medicare.com',
  domain: '602medicare.com',

  /**
   * Contact
   *
   * ONE address for the whole site: help@602medicare.com, the practice inbox.
   * Footer, contact card, legal pages, the Organization and Person schema
   * nodes, and the lead form's mailto fallback when the POST fails — all of it
   * renders this.
   *
   * A personal brian@ address is deliberately NOT published anywhere (Brian,
   * 2026-08-08). A role address survives an inbox change, can be forwarded or
   * shared without republishing the site, and is the one to hand a
   * spam-harvesting scraper. If a second address is ever wanted, it needs a
   * mailbox that provably exists first — the reason this one is help@ and not
   * hello@ is that hello@ never did.
   */
  email: 'help@602medicare.com',
  phone: {
    raw: PHONE_RAW,
    /** (602) 844-6002 — what humans see */
    display: formatPhone(PHONE_RAW),
    /** tel:+16028446002 — what devices dial */
    href: `tel:+1${PHONE_RAW.replace(/\D/g, '').slice(-10)}`,
    /**
     * +16028446002 — schema.org / structured data. E.164, no separators: it is
     * the form Google's own structured-data examples use and the one that round
     * trips through a parser unambiguously. Do not "prettify" it back to
     * +1-602-844-6002; the display string above is what humans read.
     */
    schema: `+1${PHONE_RAW}`,
  },

  /** The advisor */
  agent: {
    name: 'Brian Penner',
    firstName: 'Brian',
    title: 'Licensed Independent Medicare Advisor',
    /* No `email` here on purpose — see the note on `email` above. Brian is
       reachable through the practice inbox and the phone, and the Person node
       is already pinned by name, NPN and worksFor without a personal address
       sitting in every page's structured data. */
    npn: '8206556',
    /** Always "22+ Years". Never 21. */
    experience: '22+ Years',
    experienceYears: 22,
    statesLicensed: 13,
  },

  /** Where we are */
  address: {
    locality: 'Anthem',
    region: 'AZ',
    regionName: 'Arizona',
    postalCode: '85086',
    country: 'US',
    /**
     * No street address published — appointments are by arrangement, and there
     * is no storefront to send anyone to. City and state ONLY: do not add a
     * street line here, and do not pad it back out to "Anthem, AZ 85086". The
     * ZIP still reaches structured data through `postalCode` above, which is
     * where a parser looks for it; on the page it just reads as a half-address
     * that raises the question of the missing street.
     */
    display: 'Anthem, AZ',
  },

  /** Geo center of Anthem, AZ — used for LocalBusiness schema */
  geo: {
    latitude: 33.8675,
    longitude: -112.1466,
    /** miles */
    serviceRadius: 30,
  },

  /**
   * The footer's one-line reach claim. Deliberately shorter than `serviceArea`
   * below — it names the markets that carry the positioning and then says "the
   * Valley" rather than listing ten communities in a footer.
   *
   * scripts/audit.mjs asserts this string is in the footer of every page, so
   * rewording it means updating that check too.
   */
  servingLine:
    'Serving Anthem, Cave Creek, Carefree, Scottsdale, Glendale, Peoria, North Phoenix & the Valley.',

  /**
   * Service area — the plain-text list. The generated city PAGES and the schema
   * `areaServed` both derive from src/data/locations.ts, not from here; this is
   * the wider claim, including the communities that are genuinely served without
   * having earned a page of their own yet (Desert Hills, Cave Creek, Scottsdale,
   * Sun City). Claiming more here than the pages do is fine; claiming less is not.
   */
  serviceArea: [
    'Anthem',
    'Glendale',
    'Peoria',
    'North Phoenix',
    'New River',
    'Desert Hills',
    'Carefree',
    'Cave Creek',
    'Scottsdale',
    'Sun City',
  ],

  hours: {
    display: 'Monday – Friday, 8:00 AM – 5:00 PM MST',
    schema: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    ],
    note: 'Evening and weekend appointments available by request.',
  },

  /** Trust bar — rendered on the home page and in the footer. */
  trust: [
    '22+ Years',
    'Licensed in 13 States',
    'NPN 8206556',
  ],

  /**
   * Booking / lead destinations.
   *
   * Both stay same-origin. The scheduler behind `/book/` and the relay behind
   * `/api/lead` are **GoGuruX**; GHL Pro is a separate platform this site does
   * not talk to, so do not point either of these at a GHL URL.
   */
  links: {
    booking: '/contact/',
    quote: '/contact/?intent=quote',
    /**
     * The Google Business Profile "write a review" URL for 602 Medicare
     * (visible on Maps since 2026-09-09). Only the happy path of
     * /leave-a-review/ links here — unhappy visitors get a private form, never
     * a public link. Re-point this one value if the listing ever changes.
     */
    review: 'https://g.page/r/Cbg2zM-XptwDEBM/review',
  },

  /**
   * The short intro call every article closes with.
   *
   * `url` is the GoGuruX calendar at /book/ as of 2026-08-07. Because every CTA
   * on the site derives from this one value, pointing it here is what put a real
   * scheduler behind the footer, every Learn article, every blog post, every
   * tool page and both hubs — in one edit, exactly as this note promised.
   *
   * The embed itself needed `frame-src https://my.gogurux.com` in
   * public/_headers; the CSP is otherwise still `default-src 'self'`.
   */
  consult: {
    minutes: 60,
    url: '/book/',
    label: 'Book a free 1-hour call',
    /** Used in body copy, e.g. "a free 1-hour call" */
    phrase: 'free 1-hour call',
  },

  /**
   * The client intake form — RetireFlo, hosted, opened in a new tab.
   *
   * WHY IT IS NOT A PAGE HERE. It collects doctors, prescriptions and current
   * coverage — the answers that let Brian shop a plan accurately BEFORE the
   * appointment rather than spending the first half of it collecting basics.
   * Rebuilding it on this site would mean holding PHI in the Pages Function,
   * which `leadEndpoint` below deliberately avoids (name, phone, email, free
   * text and nothing more).
   *
   * One link because all three of Brian's sites
   * — 602 Medicare, Medicare On Main and New Mexico Medicare Help — and the
   * GoGuruX appointment reminders feed ONE intake queue. It is not a wrong
   * link. If it ever moves, it moves in all four places.
   */
  intake: {
    url: 'https://my.gogurux.com/f/ypfeoie6fdppazyn6j7g/intake-survey',
    label: 'Medicare Intake Form',
    /**
     * Brian's own words for the ask (2026-08-26), lightly formalised for a
     * public page — the SMS and the reminder email carry the chattier version.
     * The Scope of Appointment half is the part that earns the click: CMS
     * requires an SOA on file before a specific plan can be discussed.
     */
    blurb:
      'Five minutes on this form tells Brian your prescriptions, your doctors and your current coverage, so he can line up Arizona plans that fit you before the two of you talk. It also carries the Scope of Appointment Medicare requires before any specific plan is discussed.',
  },

  /**
   * Self-serve online enrollment — Brian's Sunfire PURL (2026-10-21). Compares
   * every plan in the visitor's ZIP and enrolls them with Brian as agent of
   * record. Offered as the alternative to booking, never in place of it.
   */
  enroll: {
    url: 'https://www.sunfirematrix.com/app/consumer/brock/8206556/',
    label: 'Enroll Online',
    blurb:
      "Already know the plan you want? Compare every plan in your ZIP code and enroll yourself, securely, on Sunfire. Brian stays your agent of record, so you still have a local person to call.",
  },

  /**
   * Part D-only intake (2026-10-22) — the same RetireFlo form with the doctors
   * step switched off (?noProviders=true), for Medigap and drug-plan-only clients. Footer only.
   */
  partDIntake: {
    url: 'https://my.gogurux.com/f/ypfeoie6fdppazyn6j7g/intake-survey',
    label: 'Medigap & Part D Intake Form',
  },

  /**
   * Lead endpoint — the Pages Function at `functions/api/lead.ts`.
   *
   * Same-origin on purpose. The function holds the GoGuruX inbound webhook in
   * `GOGURUX_WEBHOOK_URL` and relays to it server-side, so the credential never
   * reaches the browser and `connect-src 'self'` in public/_headers stays shut.
   * Pointing this at a CRM URL directly would publish that URL in the built
   * HTML of every page — which is why it is not done that way.
   *
   * Emptying this value is still the honest fallback: every form drops back to
   * composing a prefilled email to `site.email` rather than pretending to
   * submit. The forms take the same path when the endpoint answers non-200.
   */
  leadEndpoint: '/api/lead',

  /** Social profiles — add real URLs as they go live; empty entries are skipped in schema. */
  social: {
    // Real, owned profiles only (verified 12/12/26): the 602Medicare Facebook
    // page and the Google Business Profile behind site.review's g.page link.
    facebook: 'https://www.facebook.com/602medicare/',
    linkedin: '',
    google: 'https://www.google.com/maps?cid=278280447946667704',
  },
} as const;

/** Absolute URL helper — always canonical, always trailing-slashed. */
export function abs(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = `/${path}`.replace(/\/{2,}/g, '/');
  const withSlash = clean.endsWith('/') || /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean}/`;
  return `${site.origin}${withSlash}`;
}

export type Site = typeof site;
export default site;
