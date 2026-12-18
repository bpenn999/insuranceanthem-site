---
layout: ../../layouts/BlogLayout.astro
title: 'Do you pay IRMAA with a Medicare Advantage plan?'
seoTitle: 'Do You Pay IRMAA With Medicare Advantage? Arizona 2027'
description: 'Yes. Advantage plans do not remove IRMAA: in 2027 Part B runs $293.10 to $711.80 a month above $112,000 of income, plus $15.40 to $96.40 for drugs.'
summary: 'A $0-premium Medicare Advantage plan does not take a higher-income household out of IRMAA. The Part B surcharge applies to everyone with Part B, and the Part D surcharge applies to any Advantage plan with drug coverage. Here is which charge follows which kind of coverage, how Social Security collects it, the seven Maricopa County plans with no drug coverage, and what changes for 2027.'
category: IRMAA
publishedAt: 2026-10-17
updatedAt: 2026-12-14
readMinutes: 8
image: /blog/do-you-pay-irmaa-with-a-medicare-advantage-plan-photo.jpg
imageAlt: 'A white-haired woman in glasses, a tan sweater and a long pearl necklace types on a laptop on a leather sofa in warm window light.'
faqs:
  - q: Do you pay IRMAA if you have a Medicare Advantage plan?
    a: Yes. Social Security's own operations manual lists people with Part B and a Medicare Advantage plan with drug coverage among those who pay IRMAA when their income is over the threshold. You keep paying the Part B premium in a Medicare Advantage plan, so the Part B surcharge comes with it, and the drug coverage inside the plan carries the Part D surcharge. For 2027 the surcharge starts above $112,000 of 2025 income for a single filer and $224,000 filing jointly.
  - q: Does a $0 premium Medicare Advantage plan avoid IRMAA?
    a: No. The $0 is the plan's own premium. IRMAA is charged by Medicare on top of the Part B premium and on top of whatever the plan charges for drug coverage, even when that plan premium is zero. A single filer in the first 2027 tier in a $0 plan still pays $293.10 a month for Part B and a $15.40 Part D surcharge.
  - q: Is IRMAA paid to Medicare or to my plan?
    a: To Medicare, through Social Security. Both surcharges are normally withheld from your Social Security benefit, whatever way you pay the plan premium. If you are not drawing Social Security yet, or the benefit is too small, Medicare bills you directly. Your plan never collects it.
  - q: What happens if you don't pay the Part D IRMAA?
    a: Medicare ends your drug coverage. Under the federal rule, a directly billed Part D surcharge has a grace period that runs to the end of the third month after the billing month, and Social Security's manual says CMS then tells the plan to cancel coverage. In a Medicare Advantage plan that includes drug coverage, that is the plan you rely on, so a direct bill from Medicare is one to pay on time.
  - q: Do Medicare Advantage plans without drug coverage have IRMAA?
    a: Only the Part B piece. If your plan has no drug coverage and you have no other Medicare drug plan, there is no Part D surcharge to charge. That only works if you have creditable drug coverage somewhere else, such as the VA or TRICARE. Otherwise you risk a permanent late-enrollment penalty, and you generally cannot add a separate drug plan to an Advantage plan that leaves drugs out.
  - q: How is IRMAA calculated for 2027?
    a: From your 2025 federal tax return, using modified adjusted gross income, which is adjusted gross income plus tax-exempt interest. Social Security mails the determination late in the year, and CMS announces the 2027 dollar amounts with the Part B premium, usually in November. If your income dropped since 2025 because of a life-changing event such as retirement, you can ask Social Security to use a newer year with Form SSA-44.
sources:
  - label: 'Social Security POMS HI 01101.001 — Description of IRMAA (who pays it, including Part B with a Medicare Advantage plan with drug coverage; how Part D IRMAA is withheld or billed; cancellation for non-payment)'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601101001
  - label: 'Social Security POMS HI 01101.031 — How IRMAA is calculated and how it affects the total Medicare premium, including the Medicare Advantage reduction'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601101031
  - label: 'Social Security POMS HI 01101.020 — IRMAA sliding scale tables'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601101020
  - label: 'CMS — 2027 Medicare Parts A and B premiums and deductibles fact sheet, with the Part D income-related amounts (November 17, 2026)'
    url: https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles
  - label: 'Medicare.gov — Monthly premium for drug plans, including the 2026 Part D IRMAA table'
    url: https://www.medicare.gov/drug-coverage-part-d/costs-for-medicare-drug-coverage/monthly-premium-for-drug-plans
  - label: '42 CFR §423.4 — definitions: a "Part D plan" includes an MA-PD plan'
    url: https://www.law.cornell.edu/cfr/text/42/423.4
  - label: '42 CFR §423.293(d) — collection of the Part D IRMAA by withholding or direct bill'
    url: https://www.law.cornell.edu/cfr/text/42/423.293
  - label: '42 CFR §423.44(e) — disenrollment for failure to pay the Part D IRMAA, grace period and reinstatement'
    url: https://www.law.cornell.edu/cfr/text/42/423.44
  - label: 'CMS — CY2027 Medicare Advantage / Part D Landscape file (Maricopa County general plans, drug-coverage indicator)'
    url: https://www.cms.gov/files/zip/cy2027-landscape-202609-1.zip
---

**Yes. A Medicare Advantage plan does not take you out of IRMAA. You still pay the Part B premium in an Advantage plan, so the income-related Part B surcharge comes with it: {{irmaa.t1.partB}} to {{irmaa.t5.partB}} a month in {{figYear}} instead of {{partB.premium}}, once a single filer's {{irmaaTaxYear}} income passes {{irmaa.singleStart}} ({{irmaa.jointStart}} filing jointly). If the plan includes drug coverage, as most do, the Part D surcharge of {{irmaa.t1.partD}} to {{irmaa.t5.partD}} a month applies as well. A $0 plan premium changes neither.**

I hear the opposite assumption every fall in north Peoria. A couple in Vistancia or Trilogy sells a house in the Midwest, takes a big IRA distribution to cover the move, or does a Roth conversion in the first year of retirement, and two years later a letter from Social Security raises their Part B. When the Annual Enrollment Period opens, someone at the table says, "We'll take one of the $0 Advantage plans and get out of that." It is a reasonable guess, and it is wrong. IRMAA is charged by Medicare on your income, not by the plan on its price, and the plan you pick has almost nothing to do with it.

## Do you pay IRMAA with Medicare Advantage in {{figYear}}?

Yes. In {{figYear}} a Medicare Advantage member whose {{irmaaTaxYear}} income passed {{irmaa.singleStart}} single or {{irmaa.jointStart}} joint pays a Part B total of {{irmaa.t1.partB}} to {{irmaa.t5.partB}} a month instead of {{partB.premium}}, plus {{irmaa.t1.partD}} to {{irmaa.t5.partD}} a month on top of the plan's drug premium. Social Security sets and bills IRMAA; the Advantage plan has no say in it.

IRMAA payers were one of the groups covered in [who was left out of the $90 Medicare rebate](/blog/why-didnt-i-get-the-90-medicare-rebate/).

Those surcharges are part of your Medicare premiums at tax time too; see [are Medicare premiums tax deductible in Arizona?](/blog/are-medicare-premiums-tax-deductible-arizona/)

## Which IRMAA charge follows which kind of coverage

Social Security's operations manual (POMS HI 01101.001) lists who pays an income-related adjustment: anyone with Part B, Part B plus a Medicare Advantage plan with drug coverage, Part B plus a stand-alone drug plan, or a drug plan alone, whose income is over the threshold for their filing status. Lay that against the setups people actually carry and the pattern is simple. Part B triggers one charge, drug coverage triggers the other, and the label on the card does not matter.

<div class="table-scroll">
<table>
  <caption class="sr-only">Which IRMAA surcharges apply to each Medicare coverage setup for a household over the income threshold</caption>
  <thead>
    <tr><th scope="col">Your coverage</th><th scope="col">Part B IRMAA?</th><th scope="col">Part D IRMAA?</th></tr>
  </thead>
  <tbody>
    <tr><td>Medicare Advantage with drug coverage (MA-PD), any premium including $0</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Medicare Advantage with no drug coverage, nothing else</td><td>Yes</td><td>No</td></tr>
    <tr><td>Original Medicare plus a Medigap plan plus a stand-alone drug plan</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Original Medicare plus a Medigap plan, no drug plan</td><td>Yes</td><td>No</td></tr>
    <tr><td>A former employer's group Medicare Advantage plan with drug coverage, premium paid by the employer</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table>
</div>

<p class="table-source">Source: Social Security POMS HI 01101.001; 42 CFR §423.4 (a "Part D plan" includes an MA-PD plan). Only applies once modified adjusted gross income is over the threshold for your filing status.</p>

The two rows that surprise people are the first and the last. The $0 plan still carries both surcharges, because the Part D surcharge is added "in addition to" the plan's drug premium, whatever that premium is. And a retiree group plan paid for by a former employer still leaves the surcharge with you. Social Security's manual says the Part D amount is withheld from your benefit "regardless of how a beneficiary pays their PDP or MA-PD premium."

## What a $0 Advantage plan still costs a higher-income household

Here is the {{figYear}} schedule for a single filer, using {{irmaaTaxYear}} income. Even with a plan premium of zero, these are the amounts Medicare collects each month. Joint filers start at {{irmaa.jointStart}} and climb on a wider scale; the [IRMAA estimator](/tools/irmaa-estimator/) handles both, and married-filing-separately has its own steeper table.

<div class="table-scroll">
<table>
  <caption class="sr-only">Monthly Part B premium and Part D surcharge in 2026 by IRMAA tier for a single filer, which still apply in a $0-premium Medicare Advantage plan with drug coverage</caption>
  <thead>
    <tr><th scope="col">Single filer, {{irmaaTaxYear}} income</th><th scope="col">Part B billed per month</th><th scope="col">Part D surcharge per month</th></tr>
  </thead>
  <tbody>
    <tr><td>{{irmaa.singleStart}} or less</td><td>{{partB.premium}}</td><td>None</td></tr>
    <tr><td>Above {{irmaa.singleStart}} up to {{irmaa.t1.singleMax}}</td><td>{{irmaa.t1.partB}}</td><td>{{irmaa.t1.partD}}</td></tr>
    <tr><td>Above {{irmaa.t1.singleMax}} up to {{irmaa.t2.singleMax}}</td><td>{{irmaa.t2.partB}}</td><td>{{irmaa.t2.partD}}</td></tr>
    <tr><td>Above {{irmaa.t2.singleMax}} up to {{irmaa.t3.singleMax}}</td><td>{{irmaa.t3.partB}}</td><td>{{irmaa.t3.partD}}</td></tr>
    <tr><td>Above {{irmaa.t3.singleMax}}, under {{irmaa.topSingle}}</td><td>{{irmaa.t4.partB}}</td><td>{{irmaa.t4.partD}}</td></tr>
    <tr><td>{{irmaa.topSingle}} or more</td><td>{{irmaa.t5.partB}}</td><td>{{irmaa.t5.partD}}</td></tr>
  </tbody>
</table>
</div>

<p class="table-source">Source: CMS 2026 premium fact sheet; Medicare.gov Part D premium page; Social Security POMS HI 01101.020. Part D surcharge is on top of the plan's own drug premium, including a $0 premium.</p>

At the top tier, a single filer pays {{irmaa.t5.annualExtra}} a year more than someone at the standard premium, and none of it touches the plan. Some Advantage plans pay back part of the standard Part B premium, which Social Security subtracts from the bill, but that credit never reaches the surcharge. I went through that one tier by tier in [the Part B giveback post](/blog/is-the-medicare-part-b-giveback-worth-it-peoria-az/).

For scale: CMS says about 8% of people with Part D pay the income-related amount, and Social Security puts the Part B figure at 4 to 5% of enrollees. In the 85383 ZIP code around Lake Pleasant Parkway and Happy Valley Road, I meet a much higher share than that, mostly in the first year or two after retirement.

## How it is billed, and the bill not to ignore

You never pay IRMAA to the plan. Social Security withholds both surcharges from your monthly benefit, next to the Part B premium. If you are not collecting Social Security yet, which is common for anyone holding out to 70 for the larger check, or the benefit is too small to cover it, Medicare bills you directly instead.

That direct bill matters more than people think. Under 42 CFR §423.44(e), a directly billed Part D surcharge has a grace period ending on the last day of the third month after the billing month. After that, CMS ends the drug coverage, and Social Security's manual says CMS "tells the PDP or MA-PD to cancel coverage." If your drug coverage sits inside your Advantage plan, that is the plan your doctors and prescriptions run through. Getting it back requires paying everything owed within three months of the disenrollment. If you have delayed Social Security, put the Medicare bill on autopay.

## The Advantage plans with no drug coverage

There is one setup with no Part D surcharge: an Advantage plan without drug coverage. On the CMS 2027 landscape file, Maricopa County has 52 general Medicare Advantage plans, and 7 of them leave drugs out. They are built for veterans who fill prescriptions through the VA and military retirees on TRICARE, both of which count as creditable drug coverage.

For anyone else, choosing one of those plans to avoid IRMAA is a bad trade. Medicare generally does not let you add a separate drug plan to an Advantage plan that excludes drugs, and going without creditable drug coverage builds a [Part D late-enrollment penalty](/learn/late-enrollment-penalties/) that you pay for as long as you have drug coverage. I wrote about that choice for people with no prescriptions in [do I need Part D if I don't take prescriptions](/blog/do-i-need-medicare-part-d-if-i-dont-take-prescriptions/), and for TRICARE households in [the TRICARE For Life post](/blog/do-i-need-medicare-part-b-if-i-have-tricare-for-life/).

## Should IRMAA change your Advantage vs. Medigap decision?

On its own, no. Look back at the first table: Advantage with drugs and Medigap with a drug plan carry the same two surcharges at the same tier. IRMAA is a cost you carry into whichever door you choose, so the real decision rests on everything else.

For the higher-income retirees I see across north Peoria, that usually comes down to three things. The first is whether the specialists you use at Arrowhead, in Sun City or at Mayo Clinic Arizona are in a given network for 2027. The second is how many months you spend away from Arizona. The third is whether you would rather pay a predictable Medigap premium or carry an out-of-pocket cap that runs as high as $8,900 on the 2027 Maricopa list. [Medicare Advantage vs. Medigap](/learn/medicare-advantage-vs-medigap/) covers the general trade. What IRMAA adds is a reason to look past the advertised $0, because your Medicare bill is never $0 at these income levels.

If your 2026 Advantage plan is one of the Maricopa plans being discontinued, the same logic holds. A forced switch does not raise or lower your surcharge. If you move to Medigap with a stand-alone drug plan, the Part D surcharge simply follows the new drug plan. The steps and deadlines for that switch are in [my Advantage plan is being discontinued](/blog/medicare-advantage-plan-discontinued-what-to-do-peoria-az-2027/).

## What changes for 2027

Two things move each year, and neither is set yet.

- **The tax year.** 2027 IRMAA is based on your **2025** return. If 2025 held a home sale, a Roth conversion or a final year of salary, expect the letter from Social Security late this year. The [Roth conversion post](/blog/does-a-roth-conversion-affect-medicare-premiums/) and the [home-sale post](/blog/does-selling-my-house-affect-medicare-premiums/) cover those two triggers.
- **The dollar amounts and income brackets.** CMS announces them each November with the Part B premium; the 2027 figures came out on November 17, 2026, and every figure on this page is the {{figYear}} schedule.

If your income has dropped since 2025 because you retired, cut your hours or lost a spouse, you do not have to wait it out. Form SSA-44 asks Social Security to use a more recent year, and it works the same whichever plan you choose. [How to appeal IRMAA after retirement](/blog/how-do-i-appeal-irmaa-after-retirement/) walks through it. For whether the conversion or the sale itself made sense, talk to your tax advisor; my part is the Medicare side.

## What I'd check before December 7

1. **Find your Social Security letter** and note your tier and which tax year it used.
2. **Price plans on the full cost**: the plan premium plus your Part B premium plus your Part D surcharge, not the plan premium alone.
3. **If you do not draw Social Security yet**, confirm how Medicare is billing you and set up automatic payment.
4. **If your income fell after a qualifying event**, file Form SSA-44 now instead of waiting for 2027 to start.
5. **Choose the plan for networks, travel and the out-of-pocket cap**, since the surcharge is the same whichever way you go.

I work with households across Peoria from the Anthem office, about 25 minutes away out the Carefree Highway and down Lake Pleasant Parkway; the [Peoria page](/service-area/peoria-az/) has the local detail. If you would like the arithmetic run on your own tier and plans, [book a time](/book/) and bring the Social Security letter.
