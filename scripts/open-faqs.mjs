#!/usr/bin/env node
/**
 * open-faqs.mjs — postbuild: every FAQ <details> in dist ships OPEN and can't be collapsed.
 *
 * Brian, 2026-12-06: "expand all FAQs (no collapsed answers)". Every question and answer
 * is visible in the raw HTML and on screen, so readers (and AI crawlers that never click)
 * see the answer without a tap. Done here rather than in source so the daily blog writers
 * can keep emitting plain <details> and still ship open.
 *
 * Skipped: <details> whose <summary> mentions "transcript" (long video transcripts stay
 * collapsible on purpose) and any <details> inside a <script> (JS-built widgets).
 *
 * Shared copy: ~/Claude/Projects/open-faqs.mjs (used by MOM, NM and 602).
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] || 'dist';
const CSS =
  '<style id="faq-open">details[data-faq-open]>summary{pointer-events:none;cursor:default;list-style:none}' +
  'details[data-faq-open]>summary::-webkit-details-marker{display:none}' +
  'details[data-faq-open]>summary::after,details[data-faq-open] .faq__sign{display:none!important}</style>';

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}

let files = 0, opened = 0, kept = 0;
for (const f of walk(DIST)) {
  const html = readFileSync(f, 'utf8');
  if (!html.includes('<details')) continue;
  let changed = 0;
  const out = html.replace(/<details\b([^>]*)>/g, (tag, attrs, offset) => {
    const ahead = html.slice(offset, offset + tag.length + 400);
    const summary = (ahead.match(/<summary[^>]*>([\s\S]*?)<\/summary>/) || [, ''])[1];
    if (/transcript/i.test(summary)) { kept++; return tag; }
    // Markup inside a <script> (JS-built widgets such as plan lists) is left alone.
    if (html.lastIndexOf('<script', offset) > html.lastIndexOf('</script>', offset)) { kept++; return tag; }
    if (/\bdata-faq-open\b/.test(attrs)) return tag;
    const clean = attrs.replace(/\sopen(=("[^"]*"|'[^']*'|[^\s>]*))?(?=[\s>]|$)/g, '');
    changed++;
    return `<details${clean} open data-faq-open>`;
  });
  if (!changed) continue;
  const withCss = out.includes('id="faq-open"') ? out : out.replace('</head>', `${CSS}</head>`);
  writeFileSync(f, withCss);
  files++; opened += changed;
}
console.log(`open-faqs: ${opened} FAQ <details> opened in ${files} pages (${kept} transcripts left collapsible).`);
