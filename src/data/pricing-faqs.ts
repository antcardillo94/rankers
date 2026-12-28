import type { Question } from '../config/questions';
import { localPlans, saasPlans, low, usd, type Plan, type ServiceId } from './pricing';
import { addons, rebuild } from './addons';

const [ls, lg, lc] = localPlans;
const [ss, sg, sc] = saasPlans;
const cost = (id: string) => usd(addons.find((a) => a.id === id)!.price);
const list = <P extends Plan>(items: P[], pick: (p: P) => string) => `${pick(items[0])} on Starter, ${pick(items[1])} on Growth and ${pick(items[2])} on Scale`;
/** Marks the questions that also appear on /pricing/. */
interface PricingQuestion extends Question { common?: true }

const afterSix: PricingQuestion = {
  q: 'What happens after six months?', common: true,
  a: ['Your plan continues month to month with the same deliverables.'],
};
const websiteCost = `A rebuild is ${usd(rebuild.price)} on its own or ${usd(rebuild.retainerPrice)} with a six-month plan.`;

export const pricingFaqs: Record<ServiceId, PricingQuestion[]> = {
  local: [
    { q: 'How much does local SEO cost?', common: true, a: [
      `My plans are ${usd(ls.price)}, ${usd(lg.price)} and ${usd(lc.price)} per month. The price depends on how many areas you want to target and how much work you need each month.`,
      'Every plan starts with six months, then continues month to month.',
    ] },
    { q: 'Which local SEO package should I choose?', common: true, a: [
      `Starter suits one location that wants more work close to home. Growth covers ${low(lg.areas)} areas and doubles the new pages, so it fits most established service businesses.`,
      `Choose Scale if you have two or three locations or face tough competition over a wide area. If you’re unsure, ask for the free review and I’ll tell you which one I’d pick.`,
    ] },
    { q: 'Does every package include backlinks?', common: true, a: [
      `Yes. My monthly target is ${list(localPlans, (p) => String(p.backlinks))}.`,
      'Those are targets because the other website always decides if it will link to you. I put relevance and quality first.',
    ] },
    { q: 'How many citations will you build?', a: [
      `Up to ${list(localPlans, (p) => String(p.citations))}. That covers new submissions and corrections during onboarding, not every month.`,
      'After that I keep an eye on your listings and fix them when something changes.',
    ] },
    { q: 'What is the difference between a citation and a backlink?', a: [
      'Citations are listings of your business name, address and phone number on sites like Yelp or a trade directory. They confirm that your details are right.',
      'Backlinks are links to your website from someone else’s page, such as a local news story or a supplier. I count the two separately, so a directory listing never goes toward your backlink target.',
    ] },
    { q: 'How many towns can you target?', a: [
      `I focus on ${list(localPlans, (p) => String(p.areas))}. We choose them together, starting with the places you want more work.`,
      'Map results depend partly on how close the searcher is to you. For towns further out, the pages on your website usually do more of the work.',
    ] },
    { q: 'Can you manage multiple business locations?', a: [
      `Yes. Scale includes up to ${low(lc.locations)} locations. On any plan you can add another location from ${cost('location')} per month, which includes managing its profile.`,
    ] },
    { q: 'Do you manage my Google Business Profile?', a: [
      'Yes, on every plan. I handle your categories, services, photos and four posts a month. Scale includes four posts for each location.',
      'The profile itself is free from Google. My fee covers managing it.',
    ] },
    { q: 'Do you respond to customer reviews?', a: [
      'Yes. I write the replies and set up the requests that go out after a job. If a review involves a dispute, I’ll check the facts with you first.',
    ] },
    { q: 'Do you write and publish the content?', a: [
      'I do both. You approve each page before it goes live because you know your trade better than I do.',
    ] },
    { q: 'How long does local SEO take?', common: true, a: [
      'Profile and listing fixes can show up within two to six weeks. New pages usually need three to five months.',
      'Your competition and your starting point both affect the timing, so I can’t promise a date.',
    ] },
    { q: 'How does the lead improvement guarantee work?', a: [
      'I record your average monthly calls and form leads before the work starts. If you aren’t above that number by day 120, I keep working without a management fee for up to two more months.',
      'The conditions are listed next to the guarantee on this page.',
    ] },
    afterSix,
    { q: 'Can I upgrade my plan?', a: ['Yes. Tell me when you want more done each month and I’ll move you to the next plan.'] },
    { q: 'Do I need a new website?', a: [
      `Usually not. I’d rather improve the pages you have. If the site itself is holding you back, I’ll show you why. ${websiteCost}`,
    ] },
    { q: 'Will I own everything if we stop working together?', common: true, a: [
      'Yes. Your website, content, accounts and reporting data stay with you.',
    ] },
  ],
  saas: [
    { q: 'How much does SaaS SEO cost?', common: true, a: [
      `My plans are ${usd(ss.price)}, ${usd(sg.price)} and ${usd(sc.price)} per month. The difference is how much gets published each month and how closely I work with your team.`,
      'Every plan starts with six months, then continues month to month.',
    ] },
    { q: 'Which SaaS SEO package should I choose?', common: true, a: [
      'Starter fits a company that needs steady SEO work without making a hire. Growth is for products that already sell and want more comparison and commercial pages.',
      'Choose Scale if you want someone to lead SEO alongside your marketing and development teams.',
    ] },
    { q: 'Is content writing included?', common: true, a: [
      `Yes. I research, write, optimize and publish ${list(saasPlans, (p) => String(p.newPages))} new pieces each month.`,
    ] },
    { q: 'What counts as a content piece?', a: [
      'One new page. It can be an article, a comparison page, an alternatives page, a landing page or a product-led guide.',
      'They all come out of the same monthly allocation, so we decide together what to publish first.',
    ] },
    { q: 'What is included in a content refresh?', a: [
      'I look at what the page has lost and what now ranks above it. Then I update the copy, structure, title and internal links to match what people want from that search today.',
    ] },
    { q: 'Do you create competitor comparison pages?', a: [
      'Yes, on every plan. I also write alternatives pages. Both count toward your monthly content pieces.',
      'I keep them fair, including the cases where the other product is the better choice.',
    ] },
    { q: 'Is link building included?', common: true, a: [
      `Yes. My monthly target is ${list(saasPlans, (p) => String(p.backlinks))}. You don’t need to buy links separately.`,
    ] },
    { q: 'Do you guarantee a specific number of backlinks?', a: [
      'No. The numbers are targets for outreach. Editors decide what they publish, so nobody can honestly promise a placement.',
    ] },
    { q: 'Do you work with our existing marketing team?', a: [
      'Yes. On Growth I join in as needed. On Scale, working with your marketing and development teams is part of the plan.',
    ] },
    { q: 'Can you work with our developers?', a: [
      'Yes. I make routine fixes myself where I have access. Scale also includes tickets written so a developer can pick them up without a meeting.',
    ] },
    { q: 'Do you optimize for AI search?', a: [
      `Yes. I track ${list(saasPlans, (p) => String(p.prompts))} prompts your buyers might ask. Then I improve your pages and work on getting you into the sources those answers rely on.`,
      'I can’t promise that an AI tool will name you.',
    ] },
    { q: 'How do you track demos and signups?', a: [
      'I set up conversion tracking so a demo or signup can be tied to an organic visit. You see the numbers every month next to where you started.',
      'Scale adds pipeline attribution where your tracking and CRM allow it.',
    ] },
    { q: 'How long does SaaS SEO take?', common: true, a: [
      'New pages usually need three to five months to settle in search. Refreshed pages can move sooner because Google already knows them.',
      'Your competition and your starting point both affect the timing, so I can’t promise a date.',
    ] },
    afterSix,
    { q: 'Can I upgrade my plan?', a: ['Yes. Tell me when you want more published each month and I’ll move you to the next plan.'] },
    { q: 'Do we own the content you create?', common: true, a: [
      'Yes. Your website, content, accounts and reporting data stay with you if we stop working together.',
    ] },
  ],
};
export const commonFaqs = (service: ServiceId) => pricingFaqs[service].filter((f) => f.common);
