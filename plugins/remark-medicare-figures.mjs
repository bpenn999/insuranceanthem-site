import { visit } from 'unist-util-visit';
import {
  PLAN_YEAR,
  CONTENT_YEAR,
  IRMAA_TAX_YEAR,
  partA,
  partB,
  partD,
  irmaaBrackets,
  careCosts,
  partBLatePenalty,
  partDLatePenalty,
  usd,
} from '../src/data/medicare-figures.ts';

/**
 * Lets markdown articles reference the CY figures without hard-coding them.
 *
 *   "The standard Part B premium is {{partB.premium}} a month in {{figYear}}."
 *   → "The standard Part B premium is $209.40 a month in 2027."
 *
 * Why this exists: there are eleven articles quoting these numbers. Typing them
 * by hand would mean the November CMS update became an eleven-file find-and-
 * replace with no way to know you had missed one. With this, the update stays
 * what the README promises — one edit to src/data/medicare-figures.ts.
 *
 * Unknown tokens throw at build time rather than rendering as literal
 * `{{typo}}` on a live page. A silently wrong dollar figure on a Medicare site
 * is the exact failure this whole arrangement exists to prevent.
 */

const b = (tier) => irmaaBrackets[tier];

export const FIGURE_TOKENS = {
  // Years
  // Calendar years for editorial copy ("this year", "your {{nextYear}} plan").
  'year': String(CONTENT_YEAR),
  'nextYear': String(CONTENT_YEAR + 1),
  // The plan year the dollar figures below apply to — use next to a figure.
  'figYear': String(PLAN_YEAR),
  'irmaaTaxYear': String(IRMAA_TAX_YEAR),
  /** The year the IRMAA lookback return is filed in (PLAN_YEAR - 1). */
  'irmaaFiledYear': String(IRMAA_TAX_YEAR + 1),

  // Part B
  'partB.premium': usd(partB.standardPremium, 2),
  'partB.deductible': usd(partB.deductible),
  'partB.annual': usd(partB.standardPremium * 12),
  'partB.coinsurance': `${Math.round(partB.coinsuranceRate * 100)}%`,

  // Part A
  'partA.deductible': usd(partA.deductible),
  'partA.days61to90': usd(partA.coinsurance61to90),
  'partA.lifetimeReserve': usd(partA.lifetimeReserve),
  'partA.snf': usd(partA.snf21to100),
  'partA.snfTotal': usd(partA.snf21to100 * 80),
  'partA.premiumIfUninsured': usd(partA.premiumIfUninsured),

  // Late enrollment penalties, computed by the same functions the
  // /tools/late-enrollment-penalty-calculator/ runs. lep.b.N = N full years
  // without Part B; lep.d.N = N months without creditable drug coverage.
  'partD.base': usd(partD.baseBeneficiaryPremium, 2),
  ...Object.fromEntries([1, 2, 3, 5, 10].flatMap((y) => {
    const p = partBLatePenalty(y * 12);
    return [[`lep.b.${y}`, usd(p.monthly, 2)], [`lep.b.${y}.total`, usd(partB.standardPremium + p.monthly, 2)], [`lep.b.${y}.yearly`, usd(p.yearly, 2)]];
  })),
  ...Object.fromEntries([6, 12, 24, 36, 60, 120].flatMap((m) => {
    const p = partDLatePenalty(m, 999);
    return [[`lep.d.${m}`, usd(p.monthly, 2)]];
  })),

  // Part D
  'partD.cap': usd(partD.outOfPocketCap),
  'partD.maxDeductible': usd(partD.maxDeductible),

  // IRMAA thresholds
  'irmaa.singleStart': usd(b(1).singleMin),
  'irmaa.jointStart': usd(b(1).jointMin),
  'irmaa.topSingle': usd(b(5).singleMin),
  'irmaa.topJoint': usd(b(5).jointMin),

  // IRMAA tier 1
  'irmaa.t1.partB': usd(b(1).partBTotal, 2),
  'irmaa.t1.partD': usd(b(1).partDSurcharge, 2),
  'irmaa.t1.singleMax': usd(b(1).singleMax),
  'irmaa.t1.jointMax': usd(b(1).jointMax),

  // IRMAA tier 2
  'irmaa.t2.partB': usd(b(2).partBTotal, 2),
  'irmaa.t2.partD': usd(b(2).partDSurcharge, 2),
  'irmaa.t2.singleMax': usd(b(2).singleMax),

  // IRMAA tier 3
  'irmaa.t3.partB': usd(b(3).partBTotal, 2),
  'irmaa.t3.partD': usd(b(3).partDSurcharge, 2),
  'irmaa.t3.singleMax': usd(b(3).singleMax),

  // IRMAA tier 4
  'irmaa.t4.partB': usd(b(4).partBTotal, 2),
  'irmaa.t4.partD': usd(b(4).partDSurcharge, 2),

  // IRMAA top tier
  'irmaa.t5.partB': usd(b(5).partBTotal, 2),
  'irmaa.t5.partD': usd(b(5).partDSurcharge, 2),
  'irmaa.t5.annualExtra': usd(
    (b(5).partBTotal - partB.standardPremium + b(5).partDSurcharge) * 12
  ),

  // Long-term care costs — CareScout medians, same data the /tools/cost-of-care/
  // estimator runs on. Medians, not quotes: the surrounding copy has to say so.
  'care.surveyYear': String(careCosts.surveyYear),
  'care.az.assistedLiving': usd(careCosts.arizona.assistedLivingMonthly),
  'care.az.assistedLivingAnnual': usd(careCosts.arizona.assistedLivingMonthly * 12),
  'care.az.memoryCare': usd(careCosts.arizona.memoryCareMonthly),
  'care.az.homeCareHourly': usd(careCosts.arizona.homeCareHourly),
  'care.az.nursingSemiPrivate': usd(careCosts.arizona.nursingSemiPrivateMonthly),
  'care.az.nursingPrivate': usd(careCosts.arizona.nursingPrivateMonthly),
  'care.us.assistedLiving': usd(careCosts.national.assistedLivingMonthly),
};

const TOKEN_RE = /\{\{\s*([A-Za-z0-9_.]+)\s*\}\}/g;

export default function remarkMedicareFigures() {
  return (tree, file) => {
    const where = file?.history?.[0] ?? 'unknown file';

    // `inlineCode` is included so a token inside backticks still resolves, and
    // `html` so that tokens inside raw HTML blocks do too — blog posts build
    // their stat callouts and scrollable tables as literal markup, and without
    // this those were the one place on the site where a dollar figure had to be
    // typed by hand. Fenced `code` blocks are deliberately left alone.
    visit(tree, ['text', 'inlineCode', 'html'], (node) => {
      if (!node.value || !node.value.includes('{{')) return;

      node.value = node.value.replace(TOKEN_RE, (match, token) => {
        const value = FIGURE_TOKENS[token];
        if (value === undefined) {
          throw new Error(
            `[medicare-figures] Unknown token "${match}" in ${where}.\n` +
              `Add it to plugins/remark-medicare-figures.mjs, or fix the typo.\n` +
              `Known tokens: ${Object.keys(FIGURE_TOKENS).join(', ')}`
          );
        }
        return value;
      });
    });
  };
}
