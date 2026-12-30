---
layout: ../../layouts/BlogLayout.astro
title: 'What are the 6 gaps in Medicare, and which ones cost the most?'
seoTitle: 'What Are the 6 Gaps in Medicare? 2027 Costs, Arizona'
description: 'The costliest gap is the 20% Part B share, which has no yearly limit. A long 2027 hospital stay runs $444 to $888 a day, and custodial care is not covered.'
summary: 'There is no official list of six, but the same six gaps come up every time: the 20 percent share, long hospital stays, skilled nursing after day 20, prescriptions, dental-vision-hearing, and long-term care. I put 2027 dollars on each one and ranked them by how big the bill can get. Then I checked how all 52 general Medicare Advantage plans in Maricopa County handle the same bills. A primary care visit costs $0 on every one. Chemotherapy does not.'
category: Original Medicare
publishedAt: 2026-12-30
readMinutes: 7
image: /blog/what-are-the-6-gaps-in-medicare-2027-photo.jpg
imageAlt: 'An older couple in glasses and sweaters stand close together in a bright white kitchen, each holding a green drink.'
faqs:
  - q: What are the 6 gaps in Medicare?
    a: The six usually named are the 20 percent Part B share with no yearly limit, hospital costs (a $1,776 deductible in 2027, then daily charges from day 61), skilled nursing at $222 a day from day 21, prescription drugs, routine dental, vision and hearing care, and long-term custodial care. Medicare itself does not publish an official list of six.
  - q: Does Medicare cover 100 percent of hospital bills?
    a: No. In 2027 you pay a $1,776 deductible for each benefit period, and Medicare then covers days 1 through 60 of the hospital's inpatient charges. Days 61 through 90 cost you $444 each. After that you draw on 60 lifetime reserve days at $888 each. Doctors who treat you in the hospital bill Part B, where you owe 20 percent.
  - q: Is there a cap on Medicare out-of-pocket expenses?
    a: Not on Original Medicare by itself. Medicare says there is no yearly limit unless you have other coverage such as a Medicare Supplement. Medicare Advantage plans must have a limit, which can be as high as $9,850 in network in 2027. Part D drug costs have their own $2,400 cap in 2027.
  - q: Do I really need supplemental insurance with Medicare?
    a: You are not required to have it. Without a supplement, a Medicare Advantage plan, retiree coverage or Medicaid, you carry the 20 percent share with no ceiling. Some people can absorb that. Most would rather put a limit on it, and the choice is which kind of limit fits their budget and doctors.
  - q: What is not covered by Medicare Part A and B?
    a: Long-term custodial care, most dental care, eye exams for glasses, hearing aids and the exams to fit them, cosmetic surgery, massage therapy and most prescriptions you take at home. Those are not covered at any percentage, so a supplement that follows Medicare does not pay for them either.
  - q: Can I help my dad figure out which gaps he has?
    a: Yes. Start with the cards in his wallet. A red, white and blue card alone means the 20 percent share has no limit. A supplement card or a Medicare Advantage card means part of it is handled, and the plan's summary shows how much. He can have you on the phone when he calls Medicare or an agent, but any application is his to sign.
sources:
  - label: 'CMS — 2027 Medicare Parts A and B premiums and deductibles'
    url: https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles
  - label: 'Medicare.gov — Medicare costs (2026 and 2027 amounts)'
    url: https://www.medicare.gov/basics/costs/medicare-costs
  - label: 'Medicare.gov — What Original Medicare does not cover'
    url: https://www.medicare.gov/providers-services/original-medicare/not-covered
  - label: 'Medicare.gov — Long-term care'
    url: https://www.medicare.gov/coverage/long-term-care
  - label: 'CMS — Medicare & You 2027'
    url: https://www.medicare.gov/publications/10050-medicare-and-you.pdf
  - label: 'CMS — 2027 deductible for high-deductible Medigap options'
    url: https://www.cms.gov/files/document/cy-2027-medigap-high-deductible-options-fjg.pdf
  - label: 'CMS — Choosing a Medigap Policy'
    url: https://www.medicare.gov/publications/02110-medigap-guide-health-insurance.pdf
  - label: 'CMS — 2027 Plan Benefit Package files (cost sharing by plan)'
    url: https://www.cms.gov/files/zip/pbp-benefits-2027.zip
  - label: 'CMS — Final Contract Year 2027 Part C bid review standards (out-of-pocket limits, Table 3)'
    url: https://mabenefitsmailbox.lmi.org/MABenefitsMailbox/S3Browser/GetFile?path=Final+CY+2027+Part+C+Bid+Review+Memorandum_4-22-2026+Final.pdf
  - label: 'Medicare.gov — Medicare Advantage and drug plan enrollment periods'
    url: https://www.medicare.gov/publications/11219-Understanding-Medicare-Advantage-Medicare-Drug-Plan-Enrollment-Periods.pdf
  - label: 'CareScout — 2025 Cost of Care Survey'
    url: https://www.carescout.com/cost-of-care
---

**The six gaps in Medicare are the {{partB.coinsurance}} Part B share, hospital costs, skilled nursing after day 20, prescriptions, routine dental-vision-hearing care, and long-term care. The {{partB.coinsurance}} share is the costliest medical gap because Original Medicare puts no yearly limit on it.** Long-term care can cost more in total, and Medicare pays nothing toward it. There is no official list of six. These are the ones that come up again and again, with {{figYear}} dollars attached.

People worry about the wrong ones. Folks in Peoria call me about a copay for blood work or an MRI. Those bills are annoying, but they end. The ones that hurt come from cancer, dialysis, a broken hip that turns into months of care, or a stroke.

## Which gap in Medicare costs the most?

**For medical bills, it is the {{partB.coinsurance}} you owe under Part B, since nothing stops it from growing.** For total dollars over a lifetime, long-term care can pass it. Here are all six, ordered by how large the bill can get on Original Medicare alone.

<div class="table-scroll">
<table>
  <caption class="sr-only">Six gaps in Original Medicare in 2027, what you pay and whether the cost has a limit</caption>
  <thead>
    <tr><th scope="col">Gap</th><th scope="col">What you pay in {{figYear}}</th><th scope="col">Does it stop?</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Long-term custodial care</th><td>All of it</td><td>No</td></tr>
    <tr><th scope="row">Part B share: chemo, dialysis, surgery, equipment</th><td>{{partB.coinsurance}} after the {{partB.deductible}} deductible</td><td>No</td></tr>
    <tr><th scope="row">A very long hospital stay</th><td>{{partA.deductible}}, then {{partA.days61to90}} to {{partA.lifetimeReserve}} a day from day 61</td><td>No. You pay everything once your days run out</td></tr>
    <tr><th scope="row">Skilled nursing facility</th><td>{{partA.snf}} a day, days 21 to 100</td><td>No. You pay everything after day 100</td></tr>
    <tr><th scope="row">Prescriptions</th><td>All of it without a drug plan</td><td>Yes with Part D: {{partD.cap}} on covered drugs</td></tr>
    <tr><th scope="row">Routine dental, vision, hearing</th><td>Nearly all of it</td><td>No, but most bills are smaller and can be planned</td></tr>
  </tbody>
</table>
</div>
<p class="table-source">Source: CMS and Medicare.gov, 2027 amounts. The order is my own.</p>

## How big can the 20 percent bill get?

**As big as the treatment.** Medicare pays 80% of the approved amount and you owe the rest, every time, all year. If a course of infusions is approved at $100,000, your share is about $20,000. That figure is only an example, but the math works the same at any size.

Four things tend to run it up:

- Chemotherapy and other drugs given by infusion at a clinic
- Dialysis, usually three times a week
- Outpatient surgery, plus the surgeon and anesthesia bills
- Durable medical equipment, such as oxygen or a power wheelchair

An inpatient stay adds to it too, because the doctors who see you there bill Part B. My post on [what Medicare pays for cancer treatment](/blog/does-medicare-cover-cancer-treatment-peoria-az/) goes deeper on the drug side.

## What would a long hospital or nursing stay cost?

**A 100-day hospital stay would cost you $23,976 in {{figYear}}, and a 150-day stay $68,376, before any doctor bills.** Few people stay that long. It shows where the exposure sits, though: almost all of it comes after day 60.

<div class="table-scroll">
<table>
  <caption class="sr-only">Running total a patient owes on Original Medicare alone for long inpatient and skilled nursing stays in 2027</caption>
  <thead>
    <tr><th scope="col">Stay in one benefit period</th><th scope="col">How it adds up</th><th scope="col">Your total</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Hospital, 60 days</th><td>One deductible</td><td>{{partA.deductible}}</td></tr>
    <tr><th scope="row">Hospital, 90 days</th><td>Plus 30 days at {{partA.days61to90}}</td><td>$15,096</td></tr>
    <tr><th scope="row">Hospital, 150 days</th><td>Plus all 60 reserve days at {{partA.lifetimeReserve}}</td><td>$68,376</td></tr>
    <tr><th scope="row">Skilled nursing, 100 days</th><td>80 days at {{partA.snf}}</td><td>{{partA.snfTotal}}</td></tr>
  </tbody>
</table>
</div>
<p class="table-source">Source: my math from CMS's 2027 Part A amounts.</p>

The nursing line is the one I would worry about first. Rehab after a fall or stroke can pass day 20 far more easily than a hospital stay passes day 60. Two rules decide what you owe: [how the 100 rehab days are counted](/blog/how-long-does-medicare-pay-for-rehab-after-a-hospital-stay-peoria-az/), and whether your hospital nights were [inpatient or observation](/blog/does-medicare-cover-hospital-observation-stay/). The hospital deductible can also [hit twice in one year](/blog/medicare-part-a-deductible-every-hospital-stay-2027/).

## Does Medicare Advantage fill these gaps?

**It puts a ceiling on them, but it keeps most of the 20 percent until you reach that ceiling.** I pulled CMS's {{figYear}} benefit files for all 52 general Medicare Advantage plans sold in Maricopa County and compared the small bills with the large ones, in network.

<div class="table-scroll">
<table>
  <caption class="sr-only">In-network cost sharing on 52 general Medicare Advantage plans in Maricopa County in 2027</caption>
  <thead>
    <tr><th scope="col">Service</th><th scope="col">What the 52 plans charge</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Primary care visit</th><td>$0 on all 52</td></tr>
    <tr><th scope="row">Chemotherapy drugs given at a clinic</th><td>Up to 20% on all 52</td></tr>
    <tr><th scope="row">Dialysis</th><td>20% on 51; a flat copay on one</td></tr>
    <tr><th scope="row">Durable medical equipment</th><td>20% on 37; up to 50% on some items on 6; other rates up to 20% on 9</td></tr>
  </tbody>
</table>
</div>
<p class="table-source">Source: my count from CMS's 2027 Plan Benefit Package files. Special Needs Plans are left out.</p>

So the visit you make most often costs nothing, and the treatment you hope never to need is priced much like Original Medicare. The difference is the yearly maximum. Federal rules allow up to $9,850 in network for {{figYear}}. Maricopa's general plans run from $2,000 to $8,900, and half are at $4,825 or higher. Look up [your plan's limit in the Peoria list](/blog/medicare-advantage-out-of-pocket-maximum-peoria-az-2027/) and treat it as your cost in a cancer year.

People with kidney failure or diabetes should also look at [Arizona plans built around one condition](/blog/what-is-a-c-snp-medicare-plan-arizona-2027/), and compare the same lines side by side before choosing.

## What does a Medicare Supplement leave you paying?

**On Plan G, the {{partB.deductible}} Part B deductible is your only share of Medicare-approved care in {{figYear}}.** It pays the {{partB.coinsurance}}, the hospital deductible, and the daily charges for hospital and skilled nursing. Once Medicare's hospital days are used up, it covers up to 365 more.

The [high-deductible version of Plan G](/high-deductible-plan-g-arizona/) fills the same gaps after you have paid $3,050 in {{figYear}}. You trade a lower premium for a known bill in a bad year. That works if you could write the $3,050 check without losing sleep.

A supplement does not stretch what Medicare covers. Skilled nursing still ends at day 100. Dental, glasses, hearing aids, home prescriptions and custodial care are still yours. Switching to a supplement, or from one company to another, usually means answering health questions, so keep what you have until the new policy is approved.

## How do people pay for what is left?

**Usually with a mix of savings and one small, separate policy aimed at the bill they fear most.** Here is the order I go through it with people.

1. **Cap the 20 percent first.** Use a supplement or a Medicare Advantage plan. Everything else is secondary.
2. **Add drug coverage.** Part D stops your cost on covered drugs at {{partD.cap}} in {{figYear}}. It does not limit spending on infused Part B drugs.
3. **Set aside your worst-year number.** That is your plan's maximum, or $3,050 on high-deductible Plan G.
4. **If that cash isn't there, look at a cash policy.** Hospital indemnity pays a set amount per day, and critical illness pays a lump sum after a covered diagnosis. They have their own health questions, waiting periods and limits. The cash won't match a bill dollar for dollar. I covered [how many indemnity days to buy](/blog/how-many-days-does-hospital-indemnity-cover-medicare-arizona/) separately.
5. **Talk about long-term care early.** Arizona's median for assisted living was {{care.az.assistedLiving}} a month in the {{care.surveyYear}} CareScout survey. Medicare pays none of it. You need a family plan for that one, whether or not insurance is part of it.

## Common situations we help with

**"I only have the red, white and blue card. I'm healthy, so what am I risking?"** The {{partB.coinsurance}} with no limit. A healthy year hides it. Find out now which coverage you can still get, because health questions are easier to answer before a diagnosis.

**"I'm on a Medicare Advantage plan and just learned chemo is 20 percent. Am I stuck?"** Your yearly maximum still protects you. If you are in a Medicare Advantage plan on January 1, you can also make one change between then and March 31. Check that your cancer center is in the new plan's network before you move.

**"Mom needs help bathing and dressing, but she isn't sick."** That is custodial care, and Medicare won't pay for it at home or in assisted living. Look at her savings, any long-term care policy, VA benefits, and Arizona's Medicaid program if funds are short.

## Find your own biggest gap

Write down two numbers: the most you could owe for medical care this year, and the most you could pay without borrowing. If the first is larger, that is the gap to work on. If you want a second set of eyes, [book a call with me](/book/) or [ask for a Medigap quote](/medicare-supplement-quote/). 602 Medicare helps people across [Peoria and the northwest Valley](/service-area/peoria-az/), and there is no charge for the review.
