---
layout: ../../layouts/BlogLayout.astro
title: 'Do RMDs count toward IRMAA?'
seoTitle: 'Do RMDs Count Toward IRMAA? Arizona 2027 Brackets'
description: 'Yes. RMDs count dollar for dollar, and 2027 IRMAA starts above $112,000 single or $224,000 joint. A QCD from age 70½ stays out of that income.'
summary: 'A required minimum distribution is ordinary income, and Social Security counts every dollar of it when it sets your Medicare premium two years later. Here is when RMDs start, the first-year timing trap that stacks two of them into one tax year, how a qualified charitable distribution keeps part of the RMD out of the IRMAA math, and what a north Peoria household should get done before December 31.'
category: IRMAA
publishedAt: 2026-11-30
readMinutes: 8
image: /blog/do-rmds-count-toward-irmaa-photo.jpg
imageAlt: 'A person writes in a small planner while holding a fan of U.S. dollar bills, with a blue calculator and receipts on a wooden desk.'
faqs:
  - q: Do RMDs count toward IRMAA?
    a: Yes. A required minimum distribution from a traditional IRA, 401(k) or 403(b) is taxable income, so it sits inside your adjusted gross income, and Social Security sets your IRMAA from modified adjusted gross income, which is AGI plus tax-exempt interest. An RMD taken in 2026 is read from your 2026 tax return and sets your Part B and Part D premiums for 2028.
  - q: Does a qualified charitable distribution reduce IRMAA?
    a: It can. A qualified charitable distribution goes straight from your IRA to a qualifying charity, counts toward your RMD, and is left out of your adjusted gross income, so it never reaches the income figure Medicare uses. You must be at least 70½ on the day of the transfer, and the 2026 limit is $111,000 per person. A check you write to the same charity and deduct on Schedule A does not help, because itemized deductions come off after AGI.
  - q: How can I reduce my MAGI to avoid IRMAA?
    a: Once RMDs start, the main levers are qualified charitable distributions, taking Roth money rather than traditional IRA money for spending above the RMD, watching the timing of capital gains and tax-exempt bond interest, and not delaying your first RMD into the same year as your second. Earlier in retirement, partial Roth conversions shrink the IRA that future RMDs are calculated on. Run any of these past your tax advisor before acting.
  - q: Do Roth IRA withdrawals count toward IRMAA?
    a: Qualified Roth IRA withdrawals do not. They are not included in adjusted gross income, so they do not raise MAGI. Roth IRAs also have no required minimum distributions during the original owner's lifetime, which is why households with large traditional IRAs often convert some of the balance before RMDs begin.
  - q: Can I appeal IRMAA caused by an RMD?
    a: Generally no. Form SSA-44 covers specific life-changing events such as stopping work, a reduction in work hours, marriage, divorce or the death of a spouse. An RMD is an expected part of owning a traditional IRA, so it is not on that list. If your income dropped for a qualifying reason in the same period, the appeal is about that event, not the RMD.
  - q: Can I do a QCD from my 401(k)?
    a: No. Qualified charitable distributions are only allowed from IRAs, not from a 401(k) or 403(b) and not from an ongoing SEP or SIMPLE IRA. People who want to use QCDs usually roll the old workplace plan into a traditional IRA first. A rollover is not a taxable event when it is done correctly, but get the paperwork right with the plan administrator and your tax advisor.
sources:
  - label: 'IRS — Retirement plan and IRA required minimum distributions FAQs'
    url: https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs
  - label: 'IRS — IRA FAQs on distributions, including qualified charitable distributions'
    url: https://www.irs.gov/retirement-plans/retirement-plans-faqs-regarding-iras-distributions-withdrawals
  - label: 'Congressional Research Service — Qualified Charitable Distributions from IRAs (January 2026)'
    url: https://www.everycrsreport.com/files/2026-01-15_IF11377_61619926ac55e159b5cbc639d4891481a4c4f0a1.html
  - label: 'CMS — 2027 Medicare Parts A and B premiums and deductibles'
    url: https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles
  - label: 'Medicare.gov — Medicare costs, including the Part B premium by income'
    url: https://www.medicare.gov/basics/costs/medicare-costs
  - label: 'Social Security — Lower your IRMAA after a life-changing event'
    url: https://www.ssa.gov/medicare/lower-irmaa
  - label: 'Arizona Department of Revenue — Individual income tax information'
    url: https://azdor.gov/individuals
---

**Yes. A required minimum distribution counts toward IRMAA dollar for dollar, because it is taxable income inside your adjusted gross income, and Medicare sets its income surcharge from that figure two years later.** For {{figYear}}, the surcharge starts once modified adjusted gross income passes {{irmaa.singleStart}} on a single return or {{irmaa.jointStart}} on a joint one. The one tool that takes RMD money out of the count after age 70½ is a qualified charitable distribution, sent straight from the IRA to a charity.

So the RMD you take this December is already part of your 2028 Medicare premium. What follows is how big that effect is, the timing mistake that doubles it, and the year-end steps worth a phone call to your tax preparer.

## When RMDs begin, and why the income test catches them

Under the SECURE 2.0 Act, required minimum distributions start at **age 73 if you were born from 1951 through 1959**, and at **75 if you were born in 1960 or later**. They apply to traditional IRAs, rollover IRAs, SEP and SIMPLE IRAs, and to 401(k) and 403(b) plans, with one exception: if you are still working and don't own 5% or more of the company, your current employer's plan can usually wait until you retire.

Medicare's income-related monthly adjustment amount, IRMAA, is decided by Social Security from your **modified adjusted gross income**, which is your adjusted gross income plus tax-exempt interest. An RMD is an ordinary distribution, so all of it shows up in AGI. Nothing about it being "required" earns it a pass.

Two things make RMDs harder to manage than other income:

- **You can't skip them.** Missing one costs an excise tax on the shortfall, so the income arrives every year whether you need the cash or not.
- **They grow.** The IRS life-expectancy divisor shrinks each year, so the required percentage rises as you age. A balance that keeps growing produces a bigger RMD at 80 than at 73.

## The {{figYear}} brackets an RMD has to clear

Social Security read your {{irmaaTaxYear}} return to set {{figYear}} premiums. Each figure below is per person, per month.

<div class="table-scroll">
<table>
  <caption class="sr-only">{{figYear}} Medicare IRMAA tiers: modified adjusted gross income limits for single and joint filers, total Part B premium and Part D surcharge per person per month</caption>
  <thead>
    <tr><th scope="col">Tier</th><th scope="col">Single MAGI</th><th scope="col">Joint MAGI</th><th scope="col">Part B</th><th scope="col">Part D add-on</th></tr>
  </thead>
  <tbody>
    <tr><td>Standard</td><td>Up to {{irmaa.singleStart}}</td><td>Up to {{irmaa.jointStart}}</td><td>{{partB.premium}}</td><td>$0</td></tr>
    <tr><td>Tier 1</td><td>Up to {{irmaa.t1.singleMax}}</td><td>Up to {{irmaa.t1.jointMax}}</td><td>{{irmaa.t1.partB}}</td><td>{{irmaa.t1.partD}}</td></tr>
    <tr><td>Tier 2</td><td>Up to {{irmaa.t2.singleMax}}</td><td>Up to $354,000</td><td>{{irmaa.t2.partB}}</td><td>{{irmaa.t2.partD}}</td></tr>
    <tr><td>Tier 3</td><td>Up to {{irmaa.t3.singleMax}}</td><td>Up to $424,000</td><td>{{irmaa.t3.partB}}</td><td>{{irmaa.t3.partD}}</td></tr>
    <tr><td>Tier 4</td><td>Below {{irmaa.topSingle}}</td><td>Below {{irmaa.topJoint}}</td><td>{{irmaa.t4.partB}}</td><td>{{irmaa.t4.partD}}</td></tr>
    <tr><td>Tier 5</td><td>{{irmaa.topSingle}} and up</td><td>{{irmaa.topJoint}} and up</td><td>{{irmaa.t5.partB}}</td><td>{{irmaa.t5.partD}}</td></tr>
  </tbody>
</table>
</div>

Each line is a cliff. One dollar over a limit moves both spouses on a joint return into the higher tier for all twelve months. The [IRMAA estimator](/tools/irmaa-estimator/) shows where your own number lands, and [the IRMAA explainer](/learn/irmaa-explained/) covers how the brackets work in general.

## The first-RMD trap that stacks two years into one

The IRS lets you delay your very first RMD until **April 1 of the year after** you reach RMD age. Every later RMD is due by December 31 of its own year. It sounds like a courtesy. For IRMAA it can be expensive.

Take someone born in 1953. They turn 73 in 2026, so their first RMD is for 2026. If they use the April 1 extension, that 2026 distribution is taken in early 2027, and their 2027 RMD is still due by December 31, 2027. **Both land on the 2027 tax return**, and that return sets the 2029 Medicare premium.

For a household already near a threshold, two RMDs in one year is often what pushes them up one tier, sometimes two. Taking the first one in its own year, by December 31, spreads the income out. There can be reasons to delay anyway, such as a one-time income spike in the first year, but it should be a choice made on purpose with the IRMAA table in front of you.

## How a qualified charitable distribution keeps RMD money out of the count

A **qualified charitable distribution (QCD)** is a transfer made directly from your IRA custodian to an eligible charity. The rules that matter:

- **Age 70½ or older** on the day the money moves. That is younger than the RMD age, so QCDs can start a few years before RMDs do.
- **Up to $111,000 per person for 2026**, adjusted for inflation each year. A married couple with an IRA each can each give up to the limit.
- **IRAs only.** Not a 401(k) or 403(b), and not an ongoing SEP or SIMPLE.
- **Directly to an operating charity.** Donor-advised funds, private foundations and supporting organizations don't qualify.
- **It counts toward your RMD**, and the amount is left out of your adjusted gross income.

That last point is why it works for IRMAA. Writing a check to the same church or food bank and itemizing it on Schedule A doesn't help, because itemized deductions come off *after* AGI, and Medicare's figure is built on AGI.

One paperwork note: your custodian's Form 1099-R usually reports a QCD as an ordinary distribution. Your preparer has to report it as a QCD on the return. If that step is missed, the IRS data Social Security receives will include the money, and so will your premium.

## A north Peoria example: what $10,000 of giving is worth

Here is the kind of household I meet in Trilogy at Vistancia and the 85383 neighborhoods along Lake Pleasant Parkway. A married couple filing jointly, both past 73, giving about $10,000 a year to their church by check. Pensions, Social Security and investment income put their joint MAGI around $195,000. His IRA RMD this year is $95,000.

<div class="table-scroll">
<table>
  <caption class="sr-only">Example north Peoria couple: joint MAGI, IRMAA tier and monthly Medicare cost per person with and without a $10,000 qualified charitable distribution, using 2027 brackets</caption>
  <thead>
    <tr><th scope="col"></th><th scope="col">Without a QCD</th><th scope="col">With a $10,000 QCD</th></tr>
  </thead>
  <tbody>
    <tr><td>Joint MAGI</td><td>$290,000</td><td>$280,000</td></tr>
    <tr><td>Tier, 2027 brackets</td><td>Tier 2</td><td>Tier 1</td></tr>
    <tr><td>Part B, each, per month</td><td>$418.80</td><td>$293.10</td></tr>
    <tr><td>Part D add-on, each, per month</td><td>$39.70</td><td>$15.40</td></tr>
    <tr><td><strong>Couple's yearly Medicare cost</strong></td><td colspan="2"><strong>$3,600 less with the QCD</strong></td></tr>
  </tbody>
</table>
</div>

The 2028 brackets won't be published until next fall, so this uses the 2027 figures from the table above. The thresholds rise with inflation each year, so the exact line will move a little. The point doesn't change: **the same $10,000 the couple was already giving, sent from the IRA rather than the checkbook, saves about $3,600 in Medicare premiums**, and the gift still reaches the church.

There is an Arizona benefit too. Arizona's individual income tax starts from federal adjusted gross income and is a flat 2.5%, so money that leaves federal AGI through a QCD also stays out of your Arizona taxable income. (Arizona already exempts Social Security benefits, so that part of the income was never in the state calculation.)

## Other income that sits beside the RMD

The RMD is usually the biggest number, but it rarely acts alone. These count toward the same MAGI in the same year:

- **Inherited IRA withdrawals.** Most non-spouse heirs of an IRA inherited after 2019 have to empty it within ten years, and every withdrawal is income. A QCD is allowed from an inherited IRA if you are 70½ or older.
- **Tax-exempt bond interest.** It isn't taxed, but it is added back for IRMAA.
- **Capital gains**, including a fund's year-end distributions and the sale of a rental or second home. [Selling a house](/blog/does-selling-my-house-affect-medicare-premiums/) has its own post.
- **Roth conversions**, which I cover in [the Roth conversion post](/blog/does-a-roth-conversion-affect-medicare-premiums/). Conversions done before RMDs begin are the long-term way to shrink the balance RMDs are calculated on.

What doesn't count: qualified Roth withdrawals, money from a regular savings or brokerage account (apart from the gains), and the principal of a reverse mortgage.

One more case: when a spouse dies, the survivor usually files single from the following year, and the threshold drops from {{irmaa.jointStart}} to {{irmaa.singleStart}}, while the RMDs from the combined IRA often stay about the same. The death of a spouse is a life-changing event Social Security will consider. The RMD itself is not, as [the IRMAA appeal post](/blog/how-do-i-appeal-irmaa-after-retirement/) explains.

## What to do before December 31

1. **Check whether your 2026 RMD is out yet**, and for how much. Custodians get busy in the last two weeks of December.
2. **If you give to charity and you're 70½ or older, ask your custodian for a QCD form now.** The transfer has to leave the IRA by December 31 to count for 2026, and a check mailed to the charity may not count until it's cashed.
3. **If you turned 73 this year, decide on purpose** whether to take your first RMD by December 31 or use the April 1 extension and stack two RMDs into 2027.
4. **Give your preparer the QCD details** so the return reports it correctly.
5. **Take the whole picture to your tax advisor.** I can show you what each income level means for your Medicare premium; the tax decisions belong with them.

If you live in Peoria and want someone to walk through the Medicare side, including whether your Part D plan still makes sense once a surcharge is added, see how I work with households [across Peoria](/service-area/peoria-az/), or [book a time](/book/) and bring last year's return.

## The short version

- **RMDs count toward IRMAA dollar for dollar**, and this year's distribution sets your 2028 premium.
- **{{figYear}} surcharges start above {{irmaa.singleStart}} single and {{irmaa.jointStart}} joint**, and every tier is a cliff.
- **Delaying your first RMD to April 1** puts two RMDs on one return, so decide on purpose.
- **A QCD from age 70½** counts toward the RMD and stays out of AGI, which a deducted check does not do.
- **Nothing here is tax advice.** Bring your tax advisor in before you move money.
