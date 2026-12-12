/**
 * Free Tools hub. Each entry has a real working page — nothing here is a stub.
 */

export interface Tool {
  slug: string;
  name: string;
  blurb: string;
  /** Short verb phrase for the tile CTA */
  cta: string;
  minutes: number;
  icon: 'compass' | 'calendar' | 'calculator' | 'list' | 'scale' | 'refund' | 'home';
  /** One-line summary used only on the /tools/ hub (dup-guard 12/12: the hub
   *  summarizes, it does not repeat the tile text shown elsewhere). */
  hubBlurb: string;
  /** Three tools shown with full tiles under this tool; the rest are linked by name. */
  related: string[];
  /** "What to do with your result" paragraph shown only on this tool's page. */
  next: string;
  /** Short visible FAQ + FAQPage schema for tool pages that don't render their own. */
  faqs?: { q: string; a: string }[];
}

export const tools: Tool[] = [
  {
    slug: 'plan-type-finder',
    name: 'Advantage or Supplement?',
    blurb:
      'Six questions about your doctors, your travel and your budget. Tells you which side of the Medicare fork actually fits — and why.',
    cta: 'Find my plan type',
    minutes: 2,
    icon: 'compass',
    hubBlurb: 'A quick lean toward Medicare Advantage or a Medigap policy, with the reasons spelled out.',
    related: ['medicare-cost-estimator', 'plan-g-vs-plan-n', 'part-b-giveback'],
    next:
      'Treat the result as a direction, not a decision. If it leans toward a Supplement, the next question is which letter and at what price, and whether you are still inside the six-month window when no insurer can turn you down for health reasons. If it leans toward Advantage, the next question is whether your own doctors are in the network and how your prescriptions are covered. Either way, a short call with Brian turns the lean into a short list of real Arizona plans. It also helps to answer the six questions a second time as if you were five or ten years older. Many people pick a structure for the health they have at 65, but the choice is hardest to undo later, because moving from Advantage back to a Supplement outside your open enrollment window can mean answering health questions. If the answers flip when you picture yourself older, that is worth raising on the call.',
    faqs: [
      { q: "Is the plan type finder a recommendation?", a: "No. It weighs six answers about your doctors, travel, budget, how often you get care and extra benefits, and shows which structure they point toward and why. A recommendation needs your actual doctors checked against actual networks." },
      { q: "Can I switch from Medicare Advantage to a Supplement later?", a: "You can apply, but outside your Medigap open enrollment period Arizona insurers can ask health questions and decline you. That six-month window starts when you are 65 and enrolled in Part B, and it does not come back." },
      { q: "Does the finder store my answers?", a: "No. It runs entirely in your browser; nothing you enter is sent anywhere or saved." },
    ],
  },
  {
    slug: 'enrollment-timeline',
    name: 'Enrollment Window Checker',
    blurb:
      'Enter your birthday and get your exact Initial Enrollment Period dates, your Medigap open enrollment window, and the deadlines that carry lifetime penalties.',
    cta: 'Check my dates',
    minutes: 1,
    icon: 'calendar',
    hubBlurb: 'Your personal sign-up dates and the deadlines that carry penalties.',
    related: ['late-enrollment-penalty-calculator', 'part-a-premium', 'plan-type-finder'],
    next:
      'Put the dates on a calendar the day you get them. If your window has already opened, there is rarely a reason to wait: enrolling in the first three months gets coverage started on the first day of your birthday month. If you are still working with coverage from a current employer, your dates may be different, and the enrollment guide walks through that route. Brian can check the dates with you and file the application on the same call. The dates shown are an estimate built from the birthday you entered; Social Security makes the final determination, and your Medicare card will show the actual start dates for Part A and Part B. Keep a note of when your Medigap open enrollment begins as well, because that six-month window starts with Part B and does not come back, and it is the easiest time to buy a Supplement in Arizona.',
    faqs: [
      { q: "When is my Initial Enrollment Period?", a: "It lasts seven months: the three months before the month you turn 65, that month, and the three months after. If you were born on the first of a month, Medicare treats you as turning 65 the month before, and every window moves a month earlier." },
      { q: "What is the Medigap open enrollment period?", a: "Six months that start on the first day of the month you are both 65 and enrolled in Part B. During it, no insurer can refuse you a Medicare Supplement or charge more because of your health." },
      { q: "What if I am still working at 65?", a: "If you are covered by an employer group plan through active employment, the Part B and Part D penalties do not build up, and your enrollment clock starts when that coverage ends rather than at 65." },
    ],
  },
  {
    slug: 'medicare-cost-estimator',
    name: 'Annual Cost Estimator',
    blurb:
      'Compare what a year on a Medicare Advantage plan versus a Supplement plus Part D would realistically cost you — premiums, deductibles and expected visits included.',
    cta: 'Estimate my year',
    minutes: 3,
    icon: 'calculator',
    hubBlurb: 'A full-year cost comparison of Advantage against a Supplement with Part D.',
    related: ['plan-type-finder', 'irmaa-estimator', 'plan-g-vs-plan-n'],
    next:
      'Run it twice: once for an ordinary year and once for a bad one with a hospital stay. The gap between the two answers is the real difference between the structures, and it is usually larger than the premium difference. Then check the inputs that only you can supply, such as how often you actually see specialists. When the numbers are close, the deciding factor is often your doctors and your travel, which a calculator cannot weigh for you. Remember that the Supplement column assumes you keep the same plan letter for years, while Advantage plans can change their copays, networks and drug lists every January. So the estimate describes one year, not a decade. If you are close to choosing, bring the two totals and your list of doctors and prescriptions to a review, and Brian will price the real plans available in your county against them.',
    faqs: [
      { q: "Why compare total cost instead of premiums?", a: "A plan with no premium and thousands of dollars of exposure is not automatically cheaper than one with a higher premium and almost none. Which costs less depends on the year you actually have." },
      { q: "Are the copays in the estimator from a real plan?", a: "No. The defaults are middle-of-the-road figures for the area, not any particular plan, and you can change them to match your own usage." },
      { q: "Does the estimate cover more than one year?", a: "It covers one year. Supplement premiums rise with age, and Advantage plans can change their copays each January, so the comparison is a starting point rather than a forecast." },
    ],
  },
  {
    slug: 'irmaa-estimator',
    name: 'IRMAA Surcharge Estimator',
    blurb:
      'Higher income means a surcharge on Part B and Part D. See which bracket your tax return puts you in before the letter arrives.',
    cta: 'Check my bracket',
    minutes: 1,
    icon: 'list',
    hubBlurb: 'Which income bracket, if any, adds a surcharge to your Part B and Part D.',
    related: ['medicare-cost-estimator', 'part-a-premium', 'late-enrollment-penalty-calculator'],
    next:
      'If you land just over a threshold, look at the tax return the bracket is based on: a one-time event such as selling a house or a business can push a single year higher. If your income has dropped since then because you retired or lost a spouse, Social Security has an appeal for that, and the IRMAA appeal guide explains the form. Brian can also go over how income planning in the next few years affects what you will pay. Remember that the bracket looks back two years, so the income on your tax return from two years ago sets this year\'s surcharge, and the bracket is recalculated every year. A surcharge in one year does not mean you will pay it forever. Married couples are measured on joint income if they file jointly, so a change in filing status can also move the result.',
    faqs: [
      { q: "What income does IRMAA use?", a: "Your modified adjusted gross income from the tax return two years before the coverage year. The bracket is set again every year." },
      { q: "Do married couples each pay IRMAA?", a: "Yes. Each spouse on Medicare pays their own surcharge, based on the same joint income, so the household amount is double the per-person figure." },
      { q: "Can I appeal an IRMAA surcharge?", a: "If your income has dropped because of a life-changing event listed on Social Security's form SSA-44, such as retirement, you can ask Social Security to use your current income instead." },
    ],
  },
  {
    slug: 'plan-g-vs-plan-n',
    name: 'Plan G vs Plan N',
    blurb:
      'Plan N costs less each month but adds copays and leaves excess charges to you. Find the number of visits where the two swap places.',
    cta: 'Find my breakeven',
    minutes: 2,
    icon: 'scale',
    hubBlurb: 'The visit count where Plan N stops being the cheaper Supplement.',
    related: ['plan-type-finder', 'medicare-cost-estimator', 'irmaa-estimator'],
    next:
      'Your breakeven only matters next to real prices, and those differ by insurer, by age and by ZIP code. Ask for both letters from the same companies so the comparison is fair. Also check whether your doctors accept Medicare assignment, because excess charges are the one gap Plan N leaves that can grow. If you are already on Plan G and thinking about switching, health questions may apply outside your open enrollment window, so talk it through before you cancel anything. Remember that the comparison is about the letter, not the brand: Plan G pays the same benefits whichever insurer sells it, and so does Plan N. What differs is the premium today and how fast that premium has risen in the past, which is worth asking about directly. Brian can show you both letters side by side from the insurers he works with in your ZIP code.',
    faqs: [
      { q: "Is Plan G from one company different from Plan G from another?", a: "No. Medigap plans are standardized by federal law, so the same letter covers the same benefits whichever insurer sells it. Price and rate history are what differ." },
      { q: "What are Part B excess charges?", a: "A provider who does not accept Medicare assignment may bill up to 15% above the Medicare-approved amount. Plan G covers that; Plan N leaves it to you. Arizona does not ban excess charges." },
      { q: "How do I find my breakeven?", a: "Take the yearly premium difference between the two policies and divide it by the Plan N office copay. That is roughly how many visits a year you can make before Plan N stops being cheaper." },
    ],
  },
  {
    slug: 'part-b-giveback',
    name: 'Part B Giveback Estimator',
    blurb:
      'Some Advantage plans pay back part of your Part B premium. See what a giveback is actually worth — and what it does not touch.',
    cta: 'Estimate my giveback',
    minutes: 1,
    icon: 'refund',
    hubBlurb: 'What a Part B premium reduction is worth in dollars, and its limits.',
    related: ['plan-type-finder', 'medicare-cost-estimator', 'irmaa-estimator'],
    next:
      'Once you know the dollar figure, set it against the rest of the plan: its network, its drug coverage and its out-of-pocket maximum. A giveback that saves a modest amount each month can be outweighed by one hospital stay on a plan with a higher maximum. Only some Advantage plans offer it and only in some counties, so Brian checks which plans in your area have one and whether they also cover your doctors. Also keep in mind that the reduction is credited through Social Security, so it shows up as a smaller deduction from your benefit rather than a payment from the plan. It does not reduce an IRMAA surcharge. If you are comparing two plans and only one has a giveback, add it to that plan\'s side of the ledger, then compare the full yearly cost.',
    faqs: [
      { q: "What is a Part B giveback?", a: "Its formal name is the Part B premium reduction benefit. Some Medicare Advantage plans use part of their federal payment to cover some or all of your Part B premium, credited through Social Security as a smaller deduction from your benefit." },
      { q: "Does a giveback reduce IRMAA?", a: "No. It applies to the standard Part B premium only. An IRMAA surcharge is still owed in full." },
      { q: "Is a giveback plan always the better deal?", a: "Not necessarily. The plan pays for it somewhere, usually through a narrower network, higher copays or fewer extra benefits, so check your doctors, the out-of-pocket maximum and your drug costs first." },
    ],
  },
  {
    slug: 'part-a-premium',
    name: 'Part A Premium Calculator',
    blurb:
      'Most people get Part A free on 40 work quarters. Fewer than that and there are two tiers — find out which one applies to you.',
    cta: 'Check my quarters',
    minutes: 1,
    icon: 'calendar',
    hubBlurb: 'Whether your work history makes Part A free, and if not, what it costs.',
    related: ['enrollment-timeline', 'late-enrollment-penalty-calculator', 'irmaa-estimator'],
    next:
      'If you come up short on quarters, check a spouse\'s record before you pay anything, because it can change the answer entirely. Your Social Security statement shows your own count. If you will be buying Part A, the timing of Part B matters too, so it is worth getting the enrollment dates right before you apply. If you do have to buy Part A, the premium is set each year, so the figure here applies to the year shown. Working longer can also close the gap, since every additional quarter you earn counts toward the forty that make Part A premium-free. Your Social Security statement lists your quarters, and Brian can go over the numbers with you before you choose a start date, including whether delaying Part A makes sense if you are still covered at work.',
    faqs: [
      { q: "How many work quarters do I need for free Part A?", a: "Forty quarters, about ten years of work paying Medicare tax. Between thirty and thirty-nine quarters you pay a reduced premium; under thirty you pay the full premium." },
      { q: "Can I get free Part A through my spouse?", a: "Often, yes: if your spouse is at least 62 with forty quarters, or if you are divorced after a marriage of at least ten years, or widowed, and the other conditions are met." },
      { q: "If I buy Part A, do I need Part B?", a: "Yes. If you buy Part A, you must also enroll in and pay for Part B." },
    ],
  },
  {
    slug: 'late-enrollment-penalty-calculator',
    name: 'Late Enrollment Penalty Calculator',
    blurb:
      'Signed up for Part B or Part D late? Enter the months you went without and see the penalty in dollars a month — and whether an exception applies.',
    cta: 'Calculate my penalty',
    minutes: 1,
    icon: 'calculator',
    hubBlurb: 'The monthly penalty for signing up late for Part B or Part D.',
    related: ['enrollment-timeline', 'part-a-premium', 'irmaa-estimator'],
    next:
      'Before you accept a penalty, check whether you had coverage that counts: a current employer\'s group plan for Part B, or creditable drug coverage for Part D. If you did, gather the proof, such as the employer form or the creditable coverage letter, because it can remove the penalty entirely. If you have not enrolled yet, the sooner you do, the fewer months are added. Brian can help you sort out which situation applies. The figures shown are an estimate based on the months you entered and this year\'s base amounts, which change each January. If you think the penalty on a Social Security letter is wrong, you can ask for a reconsideration; for Part D, the plan will send you a form with a deadline for returning it. Keep copies of everything you send.',
  },
  {
    slug: 'cost-of-care',
    name: 'Cost of Care Estimator',
    blurb:
      'In-home help, assisted living or skilled nursing — what each realistically costs per year in Arizona, and what Medicare pays toward it.',
    cta: 'Estimate care costs',
    minutes: 2,
    icon: 'home',
    hubBlurb: 'Typical yearly costs of home care, assisted living and nursing care in Arizona.',
    related: ['medicare-cost-estimator', 'plan-type-finder', 'enrollment-timeline'],
    next:
      'The figure shows the size of the gap Medicare leaves for custodial care. Planning for it is easier the earlier you start, while more options remain open. The usual routes are personal savings, long-term care coverage, life insurance with care benefits and, for people with limited assets, Arizona\'s Medicaid long-term care program (ALTCS). Brian can talk through which of these is realistic for you. The yearly figures are an estimate of typical costs, and prices vary across the Valley and the rest of the state, so ask any facility or agency for its current rates. Medicare\'s role is limited to skilled care for a short period, which is why the planning conversation usually belongs alongside your Medicare decisions rather than years later, when a health event can leave fewer choices and less time to compare them.',
    faqs: [
      { q: "Does Medicare pay for assisted living?", a: "No. Medicare pays nothing toward room, board or personal care in assisted living, because that is custodial care rather than skilled care." },
      { q: "How much skilled nursing does Medicare cover?", a: "Up to 100 days per benefit period after a qualifying hospital stay, and only while you need skilled care. Days 1 to 20 are covered in full; from day 21 you pay a daily coinsurance." },
      { q: "Are the cost figures specific to Phoenix?", a: "They are Arizona statewide medians from a national cost-of-care survey. Phoenix-area prices vary considerably around them." },
    ],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export default tools;
