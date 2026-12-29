import type { Industry } from './types';
import { localPlans, low, usd } from '../pricing';
import { rebuild } from '../addons';

const [starter, growth, scale] = localPlans;

export const electrician: Industry = {
  id: 'electrician',
  slug: 'electrician-seo',
  name: 'Electrician',
  seo: {
    title: 'SEO for Electricians | Get More Local Leads | Rankers',
    description: 'Get more electrical service inquiries with SEO for electricians. Improve Google Maps visibility, target profitable services, and request a free SEO audit.',
    ogAlt: 'Get more electrical jobs from Google. SEO for electricians by Rankers.so',
    serviceName: 'SEO for electricians',
    audience: 'Electricians and electrical contractors',
  },
  hero: {
    label: 'SEO for electricians',
    before: 'Get more', emphasis: 'electrical jobs', after: 'from Google.',
    text: [
      'When homeowners search for an electrician, a panel upgrade, or an EV charger installation, you want your business to be one of the first they find.',
      'I help electrical contractors generate more calls and quote requests through Google Maps, local SEO, and better service pages.',
    ],
    cta: 'Get my free SEO audit',
    secondary: 'See how it works',
    note: 'Find out where you rank, which competitors are ahead of you, and what I’d fix first.',
    reassurance: 'No obligation. No payment required.',
  },
  example: {
    city: 'Columbus', state: 'OH',
    you: { name: 'Your Electrical Business', stars: '4.9', reviews: 215 },
    listings: [
      { name: 'Summit Electrical Services', stars: '4.8', reviews: 186 },
      { name: 'Precision Electric Co.', stars: '4.7', reviews: 142 },
      { name: 'Northstar Electrical', stars: '4.9', reviews: 98 },
      { name: 'Ironwood Electric', stars: '4.6', reviews: 73 },
      { name: 'Blue Oak Electrical', stars: '4.8', reviews: 57 },
    ],
    searches: [
      { label: 'Near me', query: 'electrician near me', rivals: [0, 1, 2], now: 4, improved: 1 },
      { label: 'Emergency', query: 'emergency electrician', rivals: [3, 0, 4], now: 6, improved: 2 },
      { label: 'Panel upgrade', query: 'electrical panel upgrade', rivals: [1, 4, 0], now: 9, improved: 1 },
      { label: 'EV charger', query: 'EV charger installation', rivals: [2, 3, 1], now: 12, improved: 2 },
      { label: 'Generator', query: 'generator installation', rivals: [4, 1, 3], now: 11, improved: 3 },
      { label: 'Residential', query: 'residential electrician', rivals: [0, 2, 4], now: 5, improved: 1 },
    ],
  },
  benefits: [
    { title: 'More qualified calls', text: 'Reach homeowners and businesses actively looking for an electrician.' },
    { title: 'Higher-value jobs', text: 'Target services such as panel upgrades, rewiring, generators, and EV charger installation.' },
    { title: 'Greater local visibility', text: 'Improve your presence across Google Maps and organic search results.' },
    { title: 'Measurable performance', text: 'Track calls, contact forms, quote requests, and other meaningful inquiries.' },
  ],
  problems: {
    title: 'Why are other electricians getting the calls?',
    text: 'You may have a good reputation, years of finished jobs, and a page of positive reviews. If competitors still show up first when someone searches for an electrician, one of these is usually why.',
    items: [
      {
        title: 'Your competitors outrank you with fewer reviews.',
        text: 'You’ve worked hard to earn five-star reviews. Yet electricians with fewer reviews keep appearing above you in Google Maps.',
        fix: 'I compare your Google Business Profile, website, local presence, and competitors to identify the gaps that could be limiting your visibility.',
        alt: 'Three electricians with 41, 67 and 88 reviews rank above your business, which has 215 reviews and sits in sixth place.',
        art: { kind: 'reviews', query: 'electrician near me', rivals: [
          { name: 'Ironwood Electric', stars: '4.6', reviews: 41 },
          { name: 'Blue Oak Electrical', stars: '4.5', reviews: 67 },
          { name: 'Northstar Electrical', stars: '4.7', reviews: 88 },
        ] },
        link: { label: 'Find out who’s ahead of me', href: '#audit' },
      },
      {
        title: 'You only show up near your business address.',
        text: 'You serve customers across several towns, but your business is difficult to find outside your immediate neighborhood.',
        fix: 'I research the areas you actually serve, improve your local presence, and create useful location-specific content for the towns where you want more business. Distance from the searcher always affects map results, so your website does more of the work in towns farther out.',
        alt: '',
        art: { kind: 'grid' },
        link: { label: 'See how my local SEO works', href: '/local-seo/' },
      },
      {
        title: 'You’re missing out on your most profitable electrical jobs.',
        text: 'Your website mentions electrical services without giving customers enough information about panel upgrades, EV charger installation, rewiring, or generator installation.',
        fix: 'I build dedicated pages around the electrical work you actually want to sell. Each page explains the service, answers customer questions, and makes requesting a quote easy.',
        alt: 'Before, the website has four pages: home, about, services and contact. After, the services page leads to six pages, one for each electrical service.',
        art: { kind: 'sitemap', before: ['Home', 'About', 'Services', 'Contact'], after: ['Electrical panel upgrades', 'EV charger installation', 'Generator installation', 'Whole-house rewiring', 'Commercial electrical services', 'Emergency electrical repairs'] },
        link: { label: 'See the services I target', href: '#services' },
      },
      {
        title: 'You’re paying Google Ads for every new customer.',
        text: 'Paid advertising can generate business quickly, but the calls can slow down as soon as you reduce your spending.',
        fix: 'I develop your organic search presence so potential customers can discover your business through unpaid search results and Google Maps.',
        alt: 'One example business gets 70 percent of inquiries from paid ads. A second example spreads them more evenly across paid ads, referrals, organic search and Google Maps.',
        art: { kind: 'channels', now: [70, 20, 4, 6], later: [30, 22, 21, 27] },
        link: { label: 'Work out what SEO has to earn', href: '#calculator' },
      },
      {
        title: 'Your website gets visitors but very few quote requests.',
        text: 'Potential customers land on your website, struggle to find the information they need, and leave without calling.',
        fix: 'I improve your service pages, mobile experience, call buttons, contact forms, and trust signals to make it easier for customers to request an estimate.',
        alt: 'Two phone screens. The first has a vague service description with no visible phone number. The second names the service, shows a phone number and has a request an estimate button.',
        art: { kind: 'phone', generic: 'Quality electrical solutions for all your needs', specific: 'Panel upgrades', points: ['100 to 200 amp', 'Permit handled', 'Free estimates'], button: 'Request an estimate' },
        link: { label: 'Ask about a website rebuild', href: '#rebuild' },
      },
      {
        title: 'You’ve paid for SEO before and couldn’t tell if it worked.',
        text: 'You received reports full of rankings and impressions, but you still couldn’t tell how many electrical jobs came from Google.',
        fix: 'I establish your starting numbers and track phone calls, quote requests, contact forms, and available booking data. Your monthly report explains what changed and what I’m working on next.',
        alt: 'An example report puts this month next to the starting numbers for phone inquiries, quote requests, contact forms, Google Maps interactions and qualified leads.',
        art: { kind: 'report', rows: [['Phone inquiries', 26, 42], ['Quote requests', 7, 12], ['Contact forms', 11, 18], ['Google Maps interactions', 140, 205], ['Qualified leads', 19, 33]] },
        link: { label: 'See an example report', href: '#report' },
      },
    ],
    end: 'Does any of this sound familiar?',
    cta: 'Get my free electrician SEO audit',
  },
  services: {
    title: 'Get found for the electrical work you actually want.',
    text: 'Ranking for “electrician near me” is only part of the opportunity. Customers also search for specific electrical services when they’re ready to request a quote.',
    items: [
      { icon: 'panel', name: 'Electrical panel upgrades', text: 'Reach homeowners looking for panel replacements, electrical service upgrades, and increased electrical capacity.', search: '200 amp panel upgrade near me' },
      { icon: 'charger', name: 'EV charger installation', text: 'Reach electric vehicle owners looking for a qualified electrician to install a home charging station.', search: 'EV charger installation near me' },
      { icon: 'generator', name: 'Generator installation', text: 'Target homeowners researching standby generators, backup power systems, and professional installation.', search: 'whole house generator installer' },
      { icon: 'clock', name: 'Emergency electrical services', text: 'Help customers find your business when they need immediate electrical assistance.', search: 'emergency electrician near me' },
      { icon: 'home', name: 'Residential electrical services', text: 'Reach homeowners searching for electrical repairs, outlet installation, circuit improvements, and troubleshooting.', search: 'residential electrician near me' },
      { icon: 'building', name: 'Commercial electrical services', text: 'Connect with businesses, property managers, and contractors looking for commercial electrical work.', search: 'commercial electrical contractor' },
      { icon: 'cable', name: 'Whole-house rewiring', text: 'Reach homeowners planning renovations, electrical replacements, and upgrades to older electrical systems.', search: 'house rewiring electrician' },
      { icon: 'lamp', name: 'Lighting installation', text: 'Target searches for recessed lighting, outdoor lighting, and electrical fixture installation.', search: 'recessed lighting installation' },
      { icon: 'clipboard', name: 'Electrical inspections', text: 'Reach customers looking for electrical inspections and evaluations.', search: 'electrical inspection near me' },
    ],
  },
  calculator: {
    title: 'How many extra electrical jobs would cover your SEO?',
    text: 'Enter your average job value and estimated profit margin to see how many additional completed jobs would cover your monthly SEO investment.',
    cta: 'Find out where you’re missing opportunities',
    defaults: { revenue: 1500, margin: 40, investment: growth.price, closeRate: 30, jobs: 5 },
  },
  deliverables: {
    title: 'Everything I handle for your electrical business.',
    text: 'I’ll manage the SEO strategy and the ongoing work required to improve your visibility, attract relevant customers, and measure performance.',
    items: [
      { icon: 'pin', name: 'Google Business Profile optimization', list: ['Business categories', 'Service information', 'Business descriptions', 'Service areas', 'Photo management', 'Weekly posts', 'Review responses', 'Profile monitoring'] },
      { icon: 'compass', name: 'Local SEO and Google Maps', list: ['Geographic visibility tracking', 'Competitor analysis', 'Local keyword research', 'Service-area targeting', 'Local ranking opportunity analysis', 'Local business information optimization'] },
      { icon: 'page', name: 'Electrical service pages', list: ['Panel upgrade pages', 'EV charger installation pages', 'Generator installation pages', 'Residential electrical services', 'Commercial electrical services', 'Emergency electrical services', 'Other relevant electrical specialties'] },
      { icon: 'flag', name: 'Service-area pages', list: ['Priority city and town research', 'Genuine location-specific content', 'Local project examples where available', 'Service-area information', 'Internal linking', 'Quote request optimization', 'No copied pages with the town name swapped'] },
      { icon: 'list', name: 'Local citations and directory management', list: ['Business information consistency', 'Relevant directory submissions', 'Industry-specific profiles', 'Duplicate listing cleanup', 'Incorrect listing corrections', 'Ongoing citation maintenance'] },
      { icon: 'link', name: 'Local link building', list: ['Local business associations', 'Trade organizations', 'Supplier relationships', 'Community partnerships', 'Relevant local publications', 'Industry outreach', 'Unlinked brand mentions'] },
      { icon: 'gear', name: 'Technical SEO and website optimization', list: ['Website structure', 'Crawling and indexing', 'Mobile usability', 'Page speed opportunities', 'Internal linking', 'Relevant structured data', 'Broken pages and technical issues'] },
      { icon: 'chart', name: 'Lead tracking and reporting', list: ['Phone inquiries', 'Contact forms', 'Quote requests', 'Google Business Profile performance', 'Organic traffic', 'Google Maps visibility', 'Completed SEO work', 'Upcoming priorities'] },
    ],
  },
  report: {
    title: 'You’ll know exactly what your SEO is doing.',
    text: 'Every month, I’ll show you the work completed, how your visibility has changed, and how many inquiries your business has received through tracked channels.',
    months: [26, 27, 31, 34, 37, 42],
    leads: [['Phone calls', 26, 42], ['Website inquiries', 11, 18], ['Quote requests', 7, 12]],
    coverage: [14, 23, 49],
    keywords: [['electrician near me', 7, 3], ['panel upgrade near me', 12, 5], ['EV charger installation', 18, 8], ['emergency electrician', 9, 6]],
    done: ['Published a panel upgrade page', 'Rewrote the generator installation page', 'Corrected six business listings', 'Added service details to the Google profile', 'Replied to nine new reviews'],
    next: ['Publish an EV charger installation page', 'Improve the emergency service page', 'Follow up with two electrical suppliers about links'],
  },
  pricing: {
    label: 'Electrician SEO pricing',
    title: 'Choose the right SEO plan for your electrical business.',
    text: 'Every plan includes Google Business Profile management, technical SEO, content, citations, link building, and monthly reporting.',
    audience: {
      starter: 'For independent electricians and smaller electrical companies looking to generate more business in their immediate area.',
      growth: 'For established electrical contractors looking to attract more customers and higher-value electrical projects across multiple service areas.',
      scale: 'For established electrical companies competing across multiple locations and larger geographic areas.',
    },
  },
  rebuild: {
    title: 'Is your current website costing you electrical jobs?',
    text: 'If your website is outdated, difficult to use on mobile, or missing important electrical service pages, I can rebuild it alongside your SEO campaign.',
    pages: 'Electrical service page structure',
  },
  process: {
    title: 'What your first 90 days look like.',
    months: [
      { title: 'Find and fix the biggest opportunities.', list: ['Review your website and Google Business Profile', 'Research competing electricians', 'Establish tracking and starting numbers', 'Identify missing service pages', 'Correct inaccurate business listings', 'Prioritize technical improvements'] },
      { title: 'Expand your local visibility.', list: ['Publish new electrical service pages', 'Improve existing website content', 'Optimize priority service areas', 'Begin relevant link-building outreach', 'Improve internal linking', 'Monitor Google Maps visibility'] },
      { title: 'Measure results and improve performance.', list: ['Review calls and quote requests', 'Evaluate search visibility', 'Identify opportunities for additional jobs', 'Improve underperforming pages', 'Continue content and authority building', 'Plan the next quarter'] },
    ],
  },
  founder: {
    title: 'You’ll work directly with me.',
    text: [
      'I’m Anthony, the SEO consultant behind Rankers.',
      'I handle the strategy, website improvements, content, and ongoing optimization myself. When you have a question about your SEO, you’ll speak directly with the person responsible for the work.',
      'I’ll explain what I’m doing, why it matters, and how we’re measuring the results.',
    ],
  },
  exclusivity: {
    title: 'One electrical contractor per service area.',
    text: 'I limit the number of directly competing electrical businesses I work with in the same market. Before taking on a new client, I’ll confirm which service areas are available.',
    cta: 'Check my service area',
  },
  faq: {
    title: 'Questions electricians ask about SEO.',
    items: [
      { q: 'How much does SEO for electricians cost?', a: [
        `My plans are ${usd(starter.price)}, ${usd(growth.price)} and ${usd(scale.price)} a month. What changes is how many locations and service areas I cover, plus how many pages I write and improve each month.`,
        'Use the calculator above to see how many extra jobs would pay for each one.',
      ] },
      { q: 'How long does electrician SEO take to work?', a: [
        'Google profile and listing fixes can show up within two to six weeks. New service pages usually need three to five months.',
        'Your competition and your starting point both affect the timing. I’ll tell you what I see in your market during the audit.',
      ] },
      { q: 'Can you help my electrical business appear on Google Maps?', a: [
        'Yes. If you have an eligible Google Business Profile, I improve its categories, services and photos, then fix the listings that disagree with it.',
        'I can improve your chances of being shown. Google still decides who appears for each search.',
      ] },
      { q: 'Why do electricians with fewer reviews rank above me?', a: [
        'Google also looks at how close you are to the searcher and how well your profile matches what they typed. Reviews are only one part of it.',
        'Another electrician may have better categories, a fuller list of services or a website page about that exact job. I check each of those in your audit.',
      ] },
      { q: 'Can you help me attract more panel upgrade and generator jobs?', a: [
        'Yes. Tell me which jobs you want more of and I’ll give those pages priority. Each one covers the questions a homeowner has before asking for a quote.',
      ] },
      { q: 'Can you help me rank in towns where I don’t have an office?', a: [
        'Partly. Map results depend on where your business is, so towns farther away are harder to reach that way.',
        `Your website can still show up there with a useful page about your work in that town. Plans cover ${low(starter.areas)}, ${low(growth.areas)} or ${low(scale.areas)} priority areas.`,
      ] },
      { q: 'Do I need a new electrical contractor website?', a: [
        'Usually not. I’d rather improve the site you have and add the service pages it’s missing.',
        `If it’s holding you back, I’ll show you why. A rebuild is ${usd(rebuild.price)} on its own or ${usd(rebuild.retainerPrice)} with a six-month plan.`,
      ] },
      { q: 'Is SEO better than Google Ads for electricians?', a: [
        'They do different jobs. Ads can bring calls this week, but you pay for every click. SEO takes longer to build, and the clicks themselves are free.',
        'If you need work right now, keep the ads running while your unpaid results improve.',
      ] },
      { q: 'Do you manage my Google Business Profile?', a: [
        'Yes, on every plan. I keep your services, photos and posts up to date. The profile itself is free from Google and stays in your name.',
      ] },
      { q: 'Will you write my electrical service pages?', a: [
        'Yes. I write them and put them on your website. You check the details first because you know the trade better than I do.',
      ] },
      { q: 'Do you help electrical contractors get more reviews?', a: [
        'Yes. I set up a request that goes out after you finish a job. I also write replies to the reviews you get.',
        'I won’t buy reviews or offer anything in return for them. Google doesn’t allow either.',
      ] },
      { q: 'Are backlinks and citations included?', a: [
        `Both are included. The monthly backlink target is ${low(starter.backlinks)}, ${low(growth.backlinks)} or ${low(scale.backlinks)}, depending on your plan. Other websites decide if they’ll link to you, so I can’t promise a placement.`,
        `Citations are business listings. I submit or correct up to ${starter.citations}, ${growth.citations} or ${scale.citations} of them during onboarding, then keep them accurate.`,
      ] },
      { q: 'Do you work with residential and commercial electricians?', a: [
        'Yes. Homeowners and property managers search differently, so I plan separate pages for each if you do both.',
      ] },
      { q: 'How do you track phone calls and quote requests?', a: [
        'I set up call tracking and connect it to your website forms before the main work begins. Your report shows how many inquiries came through each one.',
        'If you can tell me which inquiries became jobs, I can include that too.',
      ] },
      { q: 'Can you guarantee first-page rankings?', a: [
        'No. Nobody controls Google’s results, so be careful with anyone who promises you a position.',
        'I put my own fee on the line instead. Both guarantees are explained above with every condition.',
      ] },
      { q: 'How does the lead improvement guarantee work?', a: [
        'I record your average monthly calls and form leads at the start. If you aren’t above that number by day 120, I keep working without a management fee for up to two more months.',
        'The conditions above explain how I set the starting number and what isn’t covered.',
      ] },
      { q: 'What happens after the first six months?', a: ['Your plan continues month to month with the same deliverables. You can stop, stay or change plans.'] },
      { q: 'Will I own my website and content?', a: ['Yes. Your website, pages, Google profile and tracking accounts stay yours if we stop working together.'] },
      { q: 'What is included in the free SEO audit?', a: [
        'I look at your Google profile, your website and how you compare with nearby electricians. Then I send you the three things I’d fix first.',
        'You can use it with or without me.',
      ] },
      { q: 'Can I keep my existing website provider?', a: [
        'In most cases, yes. I need access to edit pages, or someone on their side who can make the changes I send. I’ll check this before you sign up.',
      ] },
    ],
  },
  audit: {
    label: 'Free electrician SEO audit',
    title: 'Let’s find out where you’re missing electrical jobs.',
    text: 'Send me your website and the areas you serve. I’ll look at your Google visibility, compare you with nearby electricians, and identify the first things I’d improve.',
    includes: ['Google Business Profile review', 'Local search visibility review', 'Competitor comparison', 'Missing electrical service opportunities', 'Website and technical SEO issues', 'Local citation review', 'Three prioritized recommendations'],
    businessLabel: 'Electrical business name',
    jobsLabel: 'Which electrical jobs would you like more of?',
    jobs: ['Residential electrical work', 'Commercial electrical work', 'Emergency repairs', 'Panel upgrades', 'EV charger installations', 'Generator installations', 'Rewiring', 'Lighting installation', 'Other'],
    cta: 'Get my free SEO audit',
    success: 'I’ve received your information and will review your electrical business.',
  },
};
