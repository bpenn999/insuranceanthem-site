---
layout: ../../layouts/BlogLayout.astro
title: 'Does my Medicare deductible start over in January?'
seoTitle: 'Does My Medicare Deductible Reset in January? Arizona 2027'
description: 'Mostly yes. On Jan. 1, 2027 the Part B deductible restarts at $292, drug deductibles at up to $700 and high-deductible Plan G at $3,050. Part A does not.'
summary: 'Most of Medicare runs on the calendar year, so on January 1 the Part B deductible, your drug plan deductible, the Part D out-of-pocket cap, a Medicare Advantage plan''s out-of-pocket maximum and the high-deductible Plan G deductible all go back to zero. The Part A hospital deductible is the exception: it follows the benefit period, not the calendar. Here is what restarts, what does not, and what a Peoria household can sensibly do in the last two weeks of December.'
category: Original Medicare
publishedAt: 2026-12-16
readMinutes: 7
image: /blog/does-my-medicare-deductible-start-over-in-january-photo.jpg
imageAlt: 'Tall saguaro cactuses stand across a grassy desert slope below red rock cliffs, lit by low afternoon sun.'
faqs:
  - q: Does the Medicare deductible start over in January?
    a: Yes for most of it. The Part B deductible ($292 in 2027), every Part D drug plan deductible, the Part D out-of-pocket cap, Medicare Advantage out-of-pocket maximums and the high-deductible Plan G deductible ($3,050 in 2027) all count from January 1 to December 31 and restart on January 1. The Part A hospital deductible does not; it is charged per benefit period.
  - q: When does the Medicare Part B deductible reset?
    a: Every January 1. The Part B deductible is an annual, calendar-year amount, $292 in 2027. Whatever you paid toward it in 2026 does not carry over, so the first Part B-covered services you get in January, such as an office visit, lab work or an outpatient scan, go toward the new deductible before Part B starts paying 80%.
  - q: Does the Medicare Part A deductible reset every 60 days?
    a: Not exactly. The Part A deductible ($1,776 in 2027) is charged once per benefit period. A benefit period starts when you are admitted as an inpatient and ends after you have gone 60 days in a row without inpatient hospital or skilled nursing care. A new admission after that starts a new benefit period and a new deductible, whatever the month.
  - q: When does the Medicare Part D deductible reset?
    a: January 1. Drug plan deductibles and the Part D out-of-pocket cap both run on the calendar year. In 2027 a plan may charge a deductible of up to $700 and the cap is $2,400, so spending that reached the 2026 cap of $2,100 starts over at zero on January 1.
  - q: Does Plan G cover the Part B deductible in January?
    a: No. Plan G pays the Part A deductible but not the Part B deductible, so a Plan G member pays the first $292 of Part B-covered care in 2027 personally, and after that Plan G covers the remaining Part B cost sharing. Only Plan C and Plan F pay the Part B deductible, and they cannot be sold to anyone who became eligible for Medicare on or after January 1, 2020.
  - q: What happens when you meet your Medicare deductible?
    a: Under Part B, Medicare pays 80% of the approved amount for covered services for the rest of the calendar year and you or your supplement pay the 20%. Under a drug plan, you move from the deductible into copays or coinsurance until your drug costs reach the yearly cap. On January 1 the count starts again.
sources:
  - label: 'Medicare.gov — Medicare costs (Part A and Part B premiums and deductibles, 2027)'
    url: https://www.medicare.gov/basics/costs/medicare-costs
  - label: 'Medicare.gov — Glossary: benefit period'
    url: https://www.medicare.gov/glossary/b
  - label: 'CMS — Deductible amount for Medigap high-deductible options F, G and J for calendar year 2027 ($3,050, effective January 1, 2027)'
    url: https://www.cms.gov/files/document/cy-2027-medigap-high-deductible-options-fjg.pdf
  - label: 'CMS — Announcement of Calendar Year 2027 Medicare Advantage Capitation Rates and Part C and Part D Payment Policies (Part D deductible and out-of-pocket threshold)'
    url: https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/announcements-and-documents
  - label: 'CMS — CY2027 Medicare Advantage and Part D landscape files (Maricopa plan deductibles and out-of-pocket limits)'
    url: https://www.cms.gov/files/zip/cy2027-landscape-202609-1.zip
  - label: 'Medicare.gov — Compare Medigap plan benefits'
    url: https://www.medicare.gov/health-drug-plans/medigap/basics/compare-plan-benefits
---

**Yes, for almost everything. On January 1 the Part B deductible starts over ({{partB.deductible}} in {{figYear}}), so does your drug plan's deductible (up to {{partD.maxDeductible}}), the Part D out-of-pocket cap ({{partD.cap}}), a Medicare Advantage plan's out-of-pocket maximum and the high-deductible Plan G deductible ($3,050 for {{figYear}}, per CMS).** The one big exception is the Part A hospital deductible ({{partA.deductible}}), which is charged per benefit period rather than per calendar year, so a hospital stay that runs across New Year's Day does not trigger a second one.

I get this question every December from retirees in Vistancia, Trilogy and the rest of [north Peoria](/service-area/peoria-az/), usually from someone who had a busy medical year, finally met every deductible, and wants to know whether the meter really goes back to zero. It does. Below is each piece, in the order people ask about it.

## Which Medicare deductibles reset on January 1?

Every Medicare cost that is counted per year counts January through December. On January 1 these all go back to zero, whatever you paid in 2026:

<div class="table-scroll">
<table>
  <caption class="sr-only">Which Medicare deductibles and out-of-pocket limits restart on January 1, 2027, and which do not</caption>
  <thead>
    <tr><th>Cost</th><th>{{figYear}} amount</th><th>Restarts January 1?</th></tr>
  </thead>
  <tbody>
    <tr><td>Part B deductible</td><td>{{partB.deductible}}</td><td>Yes, every year</td></tr>
    <tr><td>Part A hospital deductible</td><td>{{partA.deductible}} per benefit period</td><td><strong>No</strong>, follows the benefit period</td></tr>
    <tr><td>Part D drug plan deductible</td><td>Up to {{partD.maxDeductible}}, set by each plan</td><td>Yes</td></tr>
    <tr><td>Part D out-of-pocket cap</td><td>{{partD.cap}}</td><td>Yes</td></tr>
    <tr><td>Medicare Advantage out-of-pocket maximum</td><td>$2,000 to $8,900 among Maricopa general plans</td><td>Yes</td></tr>
    <tr><td>High-deductible Plan G deductible</td><td>$3,050</td><td>Yes</td></tr>
  </tbody>
</table>
</div>

The Maricopa range comes from CMS's 2027 landscape file for the 45 general Medicare Advantage plans with drug coverage sold in the county, which put the middle plan at $4,150.

## Why doesn't the Part A deductible reset in January?

The Part A deductible belongs to a benefit period, not to a year. A benefit period opens the day you are admitted as an inpatient and closes once you have spent 60 days in a row out of the hospital and out of a skilled nursing facility. If you are admitted on December 28 and discharged on January 4, that is one benefit period and one Part A deductible. Two admissions eight months apart in the same year can mean two. The [Part A deductible post](/blog/medicare-part-a-deductible-every-hospital-stay-2027/) walks through the 60-day clock in detail.

## I have Plan G. What do I pay in January?

A Plan G member pays the Part B deductible personally, {{partB.deductible}} in {{figYear}}, and then Plan G picks up the rest of the Part B cost sharing for the year. Plan G also pays the Part A deductible, so a hospital stay does not add to that. In practice the first doctor visit, blood draw or scan in January brings a bill from the office, and from that point on the bills stop. Plan N works the same way on the deductible, plus its own office and emergency-room copays.

## What about high-deductible Plan G?

High-deductible Plan G pays nothing until you have paid $3,050 in Medicare-covered costs in the calendar year, a figure CMS set for {{figYear}} in October. The Part B deductible, the Part A deductible and your 20% Part B share all count toward it, and the total goes back to zero every January 1. That reset is the trade you make for the lower premium, and it is why some households pair it with a cash-paying policy. The [high-deductible Plan G guide](/high-deductible-plan-g-arizona/) covers the break-even arithmetic.

## Does my drug plan deductible start over too?

Yes. Part D deductibles and the yearly cap on drug costs both restart January 1. For {{figYear}} a plan may charge a deductible of up to {{partD.maxDeductible}}, and the cap rises to {{partD.cap}} from $2,100 in 2026. According to CMS's 2027 landscape files, 42 of the 45 general Maricopa Advantage plans with drug coverage carry a drug deductible, 12 of them at the full {{partD.maxDeductible}}, and six of Arizona's nine stand-alone drug plans charge the full amount. That is why a January refill often costs more than the same refill did in November; [this explainer](/learn/why-drug-costs-jumped-in-january/) covers the pattern.

## Is there anything worth doing before December 31?

If you met your 2026 deductibles or your out-of-pocket maximum, care received before December 31 is still on the 2026 meter. Two reasonable questions to ask, not reasons to rush:

- **Your doctor:** is a planned test or follow-up visit something that could sensibly be done in December rather than January? That is a medical call, not a billing one.
- **Your pharmacy:** if you reached the 2026 Part D cap, can a due refill be filled before December 31 under your plan's refill rules?

Your plan's Annual Notice of Change shows your 2027 deductibles. If a plan change for 2027 is still on your mind, our post on [what you can still change after December 7](/blog/can-i-change-my-medicare-plan-after-december-7/) covers what is open now.

## Common situations we help with

**"I hit my Advantage plan's out-of-pocket maximum in October. Does that carry into 2027?"** No. Medicare Advantage out-of-pocket maximums run on the calendar year, so the count restarts January 1, and the 2027 limit may differ from this year's.

**"I'm in the hospital over New Year's. Do I pay the Part A deductible twice?"** Not under Original Medicare. One continuous stay sits in one benefit period, so it is one Part A deductible, and Plan G or Plan N pays it.

**"I have Plan G and still got a bill for my first appointment in January. Is something wrong?"** Usually not. That is the Part B deductible restarting. Once you have paid {{partB.deductible}} toward Part B services in {{figYear}}, Plan G covers the rest.

If you'd like someone to look at what you'll owe in January under your current plan, [book a free review](/book/) or ask for [a Medigap quote](/medicare-supplement-quote/).
