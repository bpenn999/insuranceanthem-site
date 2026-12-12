---
title: "Part B & Part D Late Enrollment Penalties"
seoTitle: "Medicare Late Enrollment Penalties: Part B & Part D"
description: "How the Part B and Part D late penalties are calculated, why they last for life, which coverage protects you, and the traps that catch people at 65."
summary: "Both penalties are permanent, both are avoidable, and both catch people who thought they were covered. Here is the arithmetic, the exceptions that genuinely work, and the two that do not."
category: "Enrollment"
publishedAt: 2026-08-02
updatedAt: 2026-12-12
readMinutes: 12
relatedProducts: [part-d, medicare-supplement]
relatedTools: [late-enrollment-penalty-calculator, enrollment-timeline, irmaa-estimator]
faqs:
  - q: "How much is the Part B late enrollment penalty in 2027?"
    a: "10% of the standard Part B premium for every full 12-month period you could have had Part B and did not, added for as long as you have Part B. On the 2027 standard premium of $209.40, one full year late adds $20.94 a month, two years $41.88, five years $104.70."
  - q: "How much is the Part D late enrollment penalty in 2027?"
    a: "1% of the 2027 national base beneficiary premium ($41.33) for every month you went without creditable drug coverage, rounded to the nearest 10 cents. Twelve months adds $5.00 a month, 24 months $9.90, 60 months $24.80. CMS resets the base every year, so the dollar amount moves even though your percentage does not."
  - q: "Does COBRA count as creditable coverage for Medicare?"
    a: "Not for Part B. COBRA is not coverage through current employment, so it does not stop the Part B penalty clock and does not give you the eight-month Special Enrollment Period when it ends. COBRA drug coverage can be creditable for Part D if the plan's notice says so. Retiree coverage works the same way."
  - q: "Can a late enrollment penalty be removed?"
    a: "Sometimes. For Part D, ask for a reconsideration with the form your plan sends, within 60 days of the date on the penalty letter; a Medicare contractor not connected with the plan decides, generally within 90 days. You are not charged a Part D penalty while you get Extra Help. For Part B, you generally do not pay the penalty if you qualified for a Special Enrollment Period or enroll in a Medicare Savings Program."
  - q: "Do I still pay the penalty on a Medicare Advantage plan?"
    a: "Yes. A Part B penalty rides on your Part B premium, which you keep paying on an Advantage plan. A Part D penalty is added to the premium of whatever Medicare drug coverage you have, including drug coverage built into an Advantage plan, even if you switch plans."
  - q: "Is there a Part A late enrollment penalty?"
    a: "Only if you have to buy Part A, which most people do not. If you buy it late, Medicare.gov says the premium may go up 10%, and you pay that for twice the number of years you did not sign up."
sources:
  - label: "Avoiding Medicare late-enrollment penalties"
    url: "https://www.medicare.gov/basics/costs/medicare-costs/avoid-penalties"
  - label: "When your Medicare coverage starts"
    url: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start"
  - label: "How to get Medicare prescription drug coverage"
    url: "https://www.medicare.gov/drug-coverage-part-d/how-to-get-prescription-drug-coverage"
  - label: "Medicare.gov — Part D late enrollment penalty (CMS Product 11222, July 2026)"
    url: "https://www.medicare.gov/publications/11222-part-d-late-enrollment-penalty.pdf"
  - label: "CMS — Late Enrollment Penalty (LEP) appeals"
    url: "https://www.cms.gov/medicare/appeals-grievances/prescription-drug/late-enrollment-penalty-appeals"
  - label: "CMS — Medicare Part D 2027 national average monthly bid amount (base beneficiary premium)"
    url: "https://www.cms.gov/newsroom/fact-sheets/medicare-part-d-2027-national-average-monthly-bid-amount-information"
---

Medicare's late enrollment penalties get used as a scare tactic, which is a shame, because they are real, they are permanent, and understanding them accurately is genuinely useful. They are also entirely avoidable. The people who get caught are almost never the ones who decided to gamble. They are the ones who thought they were covered.

**The short answer for {{figYear}}:** Part B adds 10% of the {{partB.premium}} standard premium for each full year you went without it ({{lep.b.1}} a month per year late). Part D adds 1% of the {{partD.base}} national base beneficiary premium for each month without creditable drug coverage ({{lep.d.12}} a month per year late). Both last as long as you have the coverage. Want your exact figure? The [late enrollment penalty calculator](/tools/late-enrollment-penalty-calculator/) does the arithmetic from the months you enter.

## How much is the Part B late enrollment penalty in {{figYear}}?

If you could have enrolled in Part B and did not, and you did not have qualifying coverage in the meantime, Medicare adds **10% of the standard premium for every full 12-month period you went without**. Partial years do not count: 23 months is one period, 24 is two.

| Full years without Part B | Penalty added each month ({{figYear}}) | Your Part B premium ({{figYear}}) | Extra per year |
|---|---|---|---|
| 1 | {{lep.b.1}} | {{lep.b.1.total}} | {{lep.b.1.yearly}} |
| 2 | {{lep.b.2}} | {{lep.b.2.total}} | {{lep.b.2.yearly}} |
| 3 | {{lep.b.3}} | {{lep.b.3.total}} | {{lep.b.3.yearly}} |
| 5 | {{lep.b.5}} | {{lep.b.5.total}} | {{lep.b.5.yearly}} |
| 10 | {{lep.b.10}} | {{lep.b.10.total}} | {{lep.b.10.yearly}} |

*Standard premium of {{partB.premium}}, before any IRMAA surcharge. Ten years late doubles the premium.*

It is added **for as long as you have Part B**. Not for a year, not until you have made up the difference.

**It grows with the premium.** Your percentage is fixed when you enroll, but the dollar amount is recalculated each year against the current standard premium. As that premium rises, so does your penalty.

**Part B is not premium-free like Part A.** Most people get Part A at no cost through their work history, which leads to a reasonable assumption that "signing up for Medicare" is handled. Part B is a separate decision with a separate premium, and it is the one with the penalty attached.

## How much is the Part D late enrollment penalty in {{figYear}}?

If you go **63 or more days in a row** after your Initial Enrollment Period without creditable prescription drug coverage, Medicare adds **1% of the national base beneficiary premium for every month you went without**, rounded to the nearest ten cents. For {{figYear}} that base is {{partD.base}}, the figure CMS set from the 2027 Part D bids.

| Months without creditable drug coverage | Penalty added each month ({{figYear}}) |
|---|---|
| 6 | {{lep.d.6}} |
| 12 | {{lep.d.12}} |
| 24 | {{lep.d.24}} |
| 36 | {{lep.d.36}} |
| 60 | {{lep.d.60}} |
| 120 | {{lep.d.120}} |

*Added to your drug plan's own premium, whatever that is. The base beneficiary premium is a CMS benchmark, not what any plan charges.*

Like Part B, the percentage is fixed and the dollar figure is recalculated every year against the new base, so it rises over time. And it follows you: Medicare says the penalty is added for as long as you have Medicare drug coverage, **even if you switch plans**.

The trap here has a very specific shape, and I see it constantly: someone takes no medication at 65, reasonably concludes a drug plan is money for nothing, skips it, and enrolls at 72 when something changes. They now pay the penalty for the rest of their life, on top of the premium they are finally paying anyway. A minimal plan at 65 would have cost less than the penalty does.

There is more on how Part D itself works in [Part D explained](/learn/medicare-part-d-explained/).

## Is there a Part A penalty too?

Only for people who have to **buy** Part A, which is a small group: most people qualify for premium-free Part A through their own or a spouse's work record. If you must buy it and sign up late, Medicare.gov says the premium may go up 10%, and you pay the higher premium for **twice the number of years** you did not sign up. Two years late means four years of the higher premium.

## What coverage actually protects you?

The exception that matters is **coverage through current employment**, yours or your spouse's.

If you or your spouse are still working and you are covered by that employer's group health plan, you can generally delay Part B without penalty. When that employment or coverage ends, you get an **eight-month Special Enrollment Period** to enroll in Part B without penalty. For Part D, the equivalent window is two months.

For drug coverage specifically, the test is whether your plan is **creditable**, meaning expected to pay at least as much as standard Part D. Your plan must tell you each year. Keep those notices. If you ever need to contest a penalty, that paperwork is the evidence.

## Why don't COBRA and retiree coverage count?

These are where the money actually gets lost, and both feel like they should count.

**COBRA is not current employment.** When you leave a job and continue coverage through COBRA, that coverage is not tied to anyone actively working. It does not protect you from the Part B penalty, and when it runs out it does not trigger the eight-month Special Enrollment Period. People spend eighteen months on COBRA believing they are covered, and discover the position only when they try to enroll.

**Retiree coverage is not current employment either.** Same reasoning, same outcome. Employer retiree coverage may be excellent health insurance and may well be creditable for Part D, but for Part B timing it does not stop the clock.

If either applies to you, take Part B on schedule. The retiree or COBRA plan then coordinates with Medicare rather than substituting for it.

## What is the small-employer trap?

This one is less well known and can be more expensive than a penalty.

If the employer has **fewer than 20 employees**, Medicare usually becomes the **primary payer** at 65 whether or not you enrolled. The group plan pays second. If you have not enrolled in Part B, there is no primary payer, and the group plan can decline the portion Medicare would have covered.

You are not merely accruing a penalty at that point. You may be substantially uninsured while believing you are fully covered.

If you are approaching 65 and still working, ask your benefits administrator one specific question: *does this employer have 20 or more employees, and does our plan pay primary or secondary once I turn 65?* Get the answer in writing.

## What does a penalty cost over a lifetime?

Abstract percentages do not convey this well, so here is what it looks like in {{figYear}} dollars.

**Someone who delays Part B by three years** with no qualifying coverage pays {{lep.b.3}} a month extra, {{lep.b.3.yearly}} a year, before the premium rises again. Over twenty years on Medicare that is roughly fifteen thousand dollars at today's premium alone, for three years of coverage they chose not to buy.

**Someone who delays Part D by five years** carries a 60% penalty: {{lep.d.60}} a month on {{figYear}}'s base. Smaller than the Part B figure, but it behaves identically: permanent, recalculated annually, payable on top of whatever their plan charges.

**The two stack.** Somebody who assumed COBRA covered them and delayed both for two years carries a Part B penalty of {{lep.b.2}} *and* a Part D penalty of {{lep.d.24}}, every month, on top of premiums they now pay anyway.

The comparison worth making is not "penalty versus no penalty". It is "penalty for life versus the cost of a minimal plan during the years you did not need it". The minimal plan wins in essentially every scenario, which is why the advice is so unhesitating.

## When does the clock start?

Your **Initial Enrollment Period** runs seven months: the three months before the month you turn 65, that month, and the three months after. Sign up in the first three months and coverage starts on the first day of your birthday month; sign up later and it starts the month after you sign up.

If you were born on the **first of a month**, Medicare treats you as reaching 65 in the *previous* month, and every window shifts a month earlier.

The [enrollment window checker](/tools/enrollment-timeline/) gives your exact dates from your date of birth, born-on-the-first rule included. Full detail on the windows is in [Medicare enrollment periods](/learn/medicare-enrollment-periods/).

## Can a late enrollment penalty be removed?

Sometimes, and it is worth checking before you assume you are stuck with it.

**Part D: ask for a reconsideration.** The steps, per Medicare's own penalty booklet:

1. **Find the penalty letter.** Your drug plan includes a reconsideration form with the notice telling you that you owe a penalty.
2. **Gather proof.** The strongest evidence is a creditable-coverage notice from an employer or union plan covering the months Medicare counted against you.
3. **Send the form within 60 days** of the date on that letter, to the address or fax number on it. Late, and you must explain why.
4. **Keep paying meanwhile.** By law the penalty is part of your premium, and a plan can disenroll you for not paying it, even while your request is pending.
5. **Wait for the decision.** A Medicare contractor not connected with your plan decides, generally within 90 days. If all or part of the penalty is wrong, your plan removes or adjusts it and tells you your correct premium.

Joining a different plan is generally *not* grounds for a reconsideration once you are already paying the penalty.

**Extra Help switches the Part D penalty off.** You are not charged a late enrollment penalty while you get Extra Help, and months without coverage *before* you qualified are not counted against you later. The income limits are higher than most people assume, and plenty of people who qualify never apply. It costs nothing to check.

**Part B: two situations where you generally don't pay it.** Medicare.gov says you generally won't pay a Part B penalty if you qualified for a **Special Enrollment Period** (the employer-coverage window above) or you **enroll in a Medicare Savings Program**, the state programs that help pay Part B premiums. Part B enrollment runs through Social Security, so a Part B penalty you believe is wrong starts there, with your proof of employer coverage in hand.

## What if I have already missed my window?

Late is not the same as too late, and the position is usually more recoverable than people fear.

**The General Enrollment Period** runs **1 January to 31 March** every year. You can enroll in Part B then, with coverage beginning the first of the month after you sign up. A penalty may apply, but coverage starts.

**Check whether a Special Enrollment Period applies first.** If you had employer coverage through current employment and it ended within the last eight months, you may still be inside the penalty-free window. The qualifying events are covered in [special enrollment periods](/learn/special-enrollment-periods/).

**Then check Extra Help and a Medicare Savings Program.** Both are income-based, both are free to apply for, and between them they can take the penalty off the table.

## What should I do now?

**Approaching 65 and not working:** enroll in Part A and Part B during your Initial Enrollment Period, and take a Part D plan even if you take nothing. Enroll in the first three months rather than the last three.

**Approaching 65 and still working:** confirm the employer has 20 or more employees, confirm the plan pays primary, and confirm in writing that the drug coverage is creditable. Then you can safely delay Part B, and note the eight-month clock that starts when the employment ends.

**On COBRA or retiree coverage:** take Part B on schedule. Neither protects you.

**Already holding a penalty letter:** check the date on it. The 60-day reconsideration window is the one deadline in this article that is genuinely short.

If you are not certain where you stand, that is a short conversation with a definite answer. [Book a free call with Brian](/book/) or ring **(602) 844-6002**, and bring your employer's coverage notices if you have them.

## The short version

- **Part B:** 10% per full year of delay ({{lep.b.1}} a month per year in {{figYear}}), for as long as you have Part B, recalculated as the premium rises.
- **Part D:** 1% of {{partD.base}} per month without creditable coverage, rounded to the dime, for as long as you have Medicare drug coverage.
- **Coverage through current employment protects you.** COBRA and retiree coverage do not, for Part B.
- **Under 20 employees** means Medicare pays primary at 65; delaying can leave you exposed.
- **A Part D penalty can be contested** within 60 days of the letter, and **Extra Help** means you are not charged one.
