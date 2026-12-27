---
layout: ../../layouts/BlogLayout.astro
title: 'I got an IRMAA letter from Social Security. What does it mean?'
seoTitle: 'Got an IRMAA Letter From Social Security? Arizona 2027'
description: 'Social Security read your 2025 tax return and added a 2027 surcharge: Part B starts at $293.10 a month instead of $209.40. You have 60 days to appeal.'
summary: 'An IRMAA letter means Social Security looked at the income on your tax return from two years back and decided your Medicare Part B and Part D premiums carry an income surcharge next year. Here is how to read the letter line by line, how long the surcharge lasts, the three ways to fix one that is wrong or out of date, and why so many of these letters land in north Peoria mailboxes in December.'
category: IRMAA
publishedAt: 2026-12-27
readMinutes: 8
image: /blog/what-does-my-irmaa-letter-mean-photo.jpg
imageAlt: 'A hand holds up a sheet of paper beside an open silver laptop on a light wooden table in a bright room.'
faqs:
  - q: When do IRMAA letters come out for 2027?
    a: People who already have Medicare and owe the surcharge get the determination with their yearly cost-of-living notice, which Social Security normally sends in December, so letters for 2027 premiums arrive in late 2026. Someone joining Medicare gets a predetermination notice first, with 10 days to say the income is wrong, and the formal determination at least 20 days later.
  - q: How long do I have to pay IRMAA?
    a: One year at a time. Social Security sets the surcharge again every year from the newest tax return the IRS gives it, so the 2027 amount comes from your 2025 return and the 2028 amount from your 2026 return. If a later return falls under the threshold, Social Security cannot charge IRMAA for that premium year.
  - q: Is IRMAA permanent?
    a: No. An IRMAA determination covers a single calendar year. It can start, change tier or stop each January depending on the return being read. People who had one big year, such as a home sale, a Roth conversion or a final bonus, usually pay the surcharge for one year and then drop back to the standard premium.
  - q: What does an IRMAA letter look like?
    a: It is a Social Security notice, not a Medicare bill. It names the tax year used, the modified adjusted gross income and filing status taken from that return, and the monthly Part B premium and Part D adjustment that result. It also explains how to ask for a new decision or file an appeal, and the deadline for doing so.
  - q: Why did my IRMAA go up?
    a: Usually because the return being read changed, not because the rules did. A 2025 return with a capital gain, a required distribution, a Roth conversion or severance can push you up a tier for 2027. The brackets themselves move each year with inflation, and the Part B premium rose for 2027, so each tier costs more in dollars too.
  - q: Can I call Social Security about my dad's IRMAA letter?
    a: You can help, but Social Security will only discuss his record with his permission. The simplest way is to make the call together with him on speaker so he can confirm who he is and say you may speak for him. For ongoing help, he can sign a consent form for Social Security to release information to you. Have his letter and the tax return it names in front of you before you call.
sources:
  - label: 'Social Security POMS HI 01101.035 — Initial IRMAA determination notices'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601101035
  - label: 'Social Security POMS HI 01101.031 — How IRMAA is calculated'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601101031
  - label: 'Social Security POMS HI 01120.001 — IRMAA new initial determinations'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601120001
  - label: 'Social Security POMS HI 01140.001 — IRMAA appeals overview'
    url: https://secure.ssa.gov/poms.nsf/lnx/0601140001
  - label: 'CMS — 2027 Medicare Parts A and B premiums and deductibles'
    url: https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles
  - label: 'Medicare.gov — Part D costs, including the income-related adjustment'
    url: https://www.medicare.gov/health-drug-plans/part-d/basics/costs
  - label: 'Medicare.gov — Ways to pay Medicare premiums'
    url: https://www.medicare.gov/basics/costs/pay-premiums
  - label: 'IRS Statistics of Income — Individual income tax ZIP code data, tax year 2022'
    url: https://www.irs.gov/statistics/soi-tax-stats-individual-income-tax-statistics-2022-zip-code-data-soi
---

**An IRMAA letter means Social Security read the income on your {{irmaaTaxYear}} federal tax return and decided your Medicare premiums carry an income surcharge in {{figYear}}.** For {{figYear}} the surcharge starts once modified adjusted gross income passes {{irmaa.singleStart}} on a single return or {{irmaa.jointStart}} on a joint one, and the lowest surcharge tier lifts Part B from {{partB.premium}} to {{irmaa.t1.partB}} a month per person, plus {{irmaa.t1.partD}} on top of any drug coverage. You have 60 days from receiving the letter to appeal it, and a faster route exists if your income has dropped.

The letter is not a penalty and it is not forever. It is a one-year decision built on a two-year-old tax return, and it is worth five minutes at the kitchen table to check that Social Security read the right return.

## What is an IRMAA letter, exactly?

An IRMAA letter is Social Security's written decision on your income-related monthly adjustment amount, the surcharge added to Part B and Part D for higher-income households. Social Security, not Medicare and not your insurance company, makes the decision, because Social Security receives the income data from the IRS every year.

There are two versions, and which one you got depends on where you are in Medicare:

- **Already on Medicare.** The determination comes with, or alongside, your yearly cost-of-living notice, usually in December. Social Security's manual calls it a targeted notice, and it is the formal decision with appeal rights.
- **Just joining Medicare.** You first get a *predetermination* notice, a heads-up with no appeal rights yet. It gives you 10 days to tell Social Security the income is wrong. The formal *initial determination* follows at least 20 days later.

If yours says "predetermination" and the figures are wrong, call now rather than waiting for the second letter.

## What should I check on my IRMAA letter?

Check three things against your own copy of the tax return it names. The letter shows the tax year Social Security used, the modified adjusted gross income it took from that return, and your filing status. MAGI here means adjusted gross income plus tax-exempt interest, so municipal bond interest counts even though it was never taxed.

Then find your tier. Every amount below is monthly and per person, so a married couple on a joint return who both have Medicare each pay it.

<div class="table-scroll">
<table>
  <caption class="sr-only">{{figYear}} IRMAA tiers by income on the {{irmaaTaxYear}} tax return, showing the monthly Part B premium and Part D adjustment each person pays</caption>
  <thead>
    <tr><th scope="col">Income on your {{irmaaTaxYear}} return</th><th scope="col">Single</th><th scope="col">Joint</th><th scope="col">Part B a month</th><th scope="col">Part D add-on</th></tr>
  </thead>
  <tbody>
    <tr><td>No surcharge</td><td>{{irmaa.singleStart}} or less</td><td>{{irmaa.jointStart}} or less</td><td>{{partB.premium}}</td><td>None</td></tr>
    <tr><td>Tier 1</td><td>to {{irmaa.t1.singleMax}}</td><td>to {{irmaa.t1.jointMax}}</td><td>{{irmaa.t1.partB}}</td><td>{{irmaa.t1.partD}}</td></tr>
    <tr><td>Tier 2</td><td>to {{irmaa.t2.singleMax}}</td><td>to $354,000</td><td>{{irmaa.t2.partB}}</td><td>{{irmaa.t2.partD}}</td></tr>
    <tr><td>Tier 3</td><td>to {{irmaa.t3.singleMax}}</td><td>to $424,000</td><td>{{irmaa.t3.partB}}</td><td>{{irmaa.t3.partD}}</td></tr>
    <tr><td>Tier 4</td><td>under {{irmaa.topSingle}}</td><td>under {{irmaa.topJoint}}</td><td>{{irmaa.t4.partB}}</td><td>{{irmaa.t4.partD}}</td></tr>
    <tr><td>Tier 5</td><td>{{irmaa.topSingle}} or more</td><td>{{irmaa.topJoint}} or more</td><td>{{irmaa.t5.partB}}</td><td>{{irmaa.t5.partD}}</td></tr>
  </tbody>
</table>
</div>

If the year on the letter is {{irmaaTaxYear}}, the income matches line 11 plus line 2a of that return, and the filing status is right, the letter is correct, even if it hurts. The [IRMAA estimator](/tools/irmaa-estimator/) will confirm the tier from your own numbers.

## Is the IRMAA on my letter permanent?

No. An IRMAA determination covers one calendar year. Social Security asks the IRS for new figures every year, so your {{figYear}} surcharge comes from your {{irmaaTaxYear}} return and the following year's comes from your {{irmaaFiledYear}} return. Social Security's own manual says that when the IRS data does not show a surcharge is owed, Social Security cannot impose one.

That is why a single large year usually means a single year of surcharge. The house you sold before moving to Arizona, a partial Roth conversion or a last bonus on the way out of work each show up once. (Those three are covered in [what a home sale does to Medicare premiums](/blog/does-selling-my-house-affect-medicare-premiums/) and [Roth conversions and Medicare premiums](/blog/does-a-roth-conversion-affect-medicare-premiums/).) Required minimum distributions are the exception, because they come back every year.

## What if my IRMAA letter is wrong, or my income has dropped?

There are three different fixes, and picking the right one saves weeks.

1. **The income has fallen because of a life event.** If you stopped working, cut your hours, married, divorced, lost a spouse, lost a pension or income-producing property, or received a one-time payment from an employer, ask for a new decision based on your current-year income, usually on Form SSA-44. Social Security's manual says a new decision often gets the same result as an appeal, and faster. The step-by-step is in [how to appeal IRMAA after retirement](/blog/how-do-i-appeal-irmaa-after-retirement/).
2. **The letter used an older return.** If the IRS did not yet have your {{irmaaTaxYear}} return, perhaps because you filed on extension, Social Security can use the return from three years back. Send the signed {{irmaaTaxYear}} return or an IRS transcript, and Social Security can redo the decision on the newer year.
3. **The numbers themselves are wrong.** If you filed an amended return, send it with the IRS's acknowledgment that it was received. If you think the IRS's own figures are wrong, that gets corrected with the IRS first, and Social Security acts once you have the IRS's correction in writing.

If you simply disagree with the decision, you can request a reconsideration within 60 days of receiving the letter. Social Security assumes you received it five days after the date printed on it.

## Where does the IRMAA money come out?

If you collect Social Security, both surcharges are taken out of your monthly benefit along with the standard Part B premium, starting with the January payment. If you don't collect benefits yet, Medicare bills you directly. The Part D adjustment is paid to Medicare, not to your drug plan or Advantage plan, and you owe it even when someone else pays your plan premium.

Two things the letter does not change. A Part B giveback plan lowers only the standard premium and never touches IRMAA, and a Medicare Supplement premium is not based on income at all. The [Part D surcharge on an Advantage plan](/blog/do-you-pay-irmaa-with-a-medicare-advantage-plan/) and [whether Medigap premiums depend on income](/blog/are-medicare-supplement-premiums-based-on-income-arizona/) go through both in detail. For the whole January deduction, see [how much Medicare will take out of Social Security in 2027](/blog/how-much-will-medicare-take-out-of-social-security-2027/).

## Why these letters pile up in north Peoria

The IRS publishes income counts by ZIP code. For tax year 2022, the latest year released, **6,280 of the 34,240 returns filed in 85383, about 18%, reported adjusted gross income of $200,000 or more.** In 85345, the older core of Peoria to the south, it was 330 of 28,290, about 1%. Statewide it was about 7%. Those counts cover every age, and $200,000 is not an IRMAA line, but they show how close a lot of Vistancia, Trilogy and Happy Valley corridor households sit to the joint threshold.

The other local pattern is timing. Many couples who move to north Peoria sell a house elsewhere, take a final payout from work or start required distributions in the same year, and that is the year the letter is built from. [Medicare in Peoria](/service-area/peoria-az/) has more on how the north and south ends of the city differ.

## Common situations we help with

**"I retired in 2026, but the letter uses my 2025 salary."** That is the textbook case for Form SSA-44. Stopping work is a life-changing event, so Social Security can price {{figYear}} on your expected 2026 income instead.

**"My wife died last spring, and the letter still treats us as joint filers."** The death of a spouse is on the list of qualifying events, and your filing status change matters for the brackets. The post on [IRMAA after a spouse's death](/blog/what-happens-to-my-medicare-when-my-spouse-dies/) covers the rest of what changes.

**"We sold our house in another state in 2025, and now we're in tier 2."** A home-sale gain is not on the life-event list, so it usually means one year of surcharge. Check the gain against the home-sale exclusion with your tax advisor, and expect the surcharge to drop off when your 2026 return is read.

## What to do this week

1. **Pull the tax return named on the letter** and compare the income and filing status line by line.
2. **If it is a predetermination notice and it is wrong, call within 10 days.**
3. **If your income dropped because of a life event**, start Form SSA-44 now. The surcharge starts in January either way, and if Social Security changes its decision, your premium is adjusted to match.
4. **Keep the letter.** You'll need its date if you appeal, and its tax year if you call.
5. **Talk to your tax advisor before December 31** if your 2026 income is near a line. It is the return that sets your 2028 premiums.

If you'd like a second set of eyes on how the letter fits with your plan for next year, you can [book a no-cost review](/book/) and I'll go through it with you. Questions about appeals strategy, Roth conversions or reporting income belong with your tax professional, and I'm glad to work alongside them.
