export interface Question {
  q: string;
  a: string[];
}

const reviews: Question = {
  q: 'Why do competitors with worse reviews outrank me?',
  a: [
    'Google looks at how close you are to the searcher, how well your profile matches the search and how well known your business is. Reviews only feed into the last one.',
    "Someone with half your reviews can still beat you with better categories, a fuller service list or cleaner listings. Those are fixable. They’re usually where I start.",
  ],
};

const selfSearch: Question = {
  q: "I search my own business and I come up first. Isn’t that fine?",
  a: [
    "It’s the easiest test there is to pass. Google adjusts results to where you’re standing and what you’ve searched before.",
    'What matters is where you land when someone two towns over searches for the service and not your name. I check that instead. It usually looks quite different.',
  ],
};

const guarantee: Question = {
  q: 'Can you guarantee rankings?',
  a: [
    "No. Nobody controls Google’s results, so be careful with anyone who says they can.",
    "I put my own fee on the line instead. Every plan comes with a 30-day money-back guarantee. Local SEO plans also have a guarantee tied to your calls and form leads, with every condition listed next to it.",
  ],
};

const timing: Question = {
  q: 'How long does SEO take?',
  a: [
    'Profile and listing corrections can show up within two to six weeks because they fix information Google already has. New pages usually need three to five months.',
    "You’ll see what I’ve done every month, next to your starting numbers.",
  ],
};

const ai: Question = {
  q: 'Does SEO still matter if AI answers the search?',
  a: [
    'Yes. ChatGPT, Gemini and Google’s AI Overviews rely on many of the same sources: your website, your listings, review sites and what other people publish about you.',
    'I check which sources come up for your searches and work on getting you into them. I can’t promise that any AI tool will name you.',
  ],
};

const aeo: Question = {
  q: 'What are AEO and GEO?',
  a: [
    'AEO is answer engine optimization. GEO is generative engine optimization. Both mean helping your business show up in answers from tools like ChatGPT, Perplexity, and Google’s AI Overviews. Much of the work overlaps with SEO, so I handle them together.',
  ],
};

const website: Question = {
  q: 'Do I need a new website?',
  a: [
    "Usually not. I’d rather fix the pages you have and add the ones you’re missing.",
    "If the site is too slow or too hard to edit, I’ll say so and show you why. Rebuilds are a separate price, and it’s lower when you’re on a six-month retainer.",
  ],
};

const ownership: Question = {
  q: 'Do I own everything if we stop?',
  a: [
    'Yes. Pages, profile, tracking and logins all stay with you.',
    'I work with manager access to your accounts. You remain the owner the whole time.',
  ],
};

const competitors: Question = {
  q: 'Do you work with my competitors?',
  a: ['I take one client per trade in each area.'],
};

const otherTowns: Question = {
  q: "Can I show up in towns where I don’t have an office?",
  a: [
    "Partly. Map results lean on your physical location, so a town 20 miles away is hard to reach that way.",
    'The regular results below the map are more open. Useful pages about your work in that town give you a fair shot there.',
  ],
};

const access: Question = {
  q: 'What do you need from me?',
  a: [
    'Manager access to your Google Business Profile, plus your website, Analytics and Search Console. If some of those are missing, I help you set them up.',
    'After that, I need a quick yes or no on new pages. You know your trade better than I do, so I check the details with you.',
  ],
};

const currentAgency: Question = {
  q: 'What if I already pay someone for SEO?',
  a: [
    "Ask for the free review anyway. I’ll tell you plainly if the work looks sound. You can take the notes back to whoever you use now.",
  ],
};

const lowVolume: Question = {
  q: 'Our keywords have almost no search volume. Is SEO worth it?',
  a: [
    'Often, yes. Someone typing "alternatives for agencies" after your category name may be weeks from buying. Fifty of those visits can be worth more than thousands from a general article.',
    'If the searches really aren’t there, I’ll tell you during the free review.',
  ],
};

const writing: Question = {
  q: 'Who writes the pages?',
  a: [
    'I do. I start with your product, your sales calls and your support tickets because the useful details are already there.',
    'You approve every page before it goes live.',
  ],
};

const engineers: Question = {
  q: 'Will this eat up our engineering time?',
  a: [
    "I keep it small. If I have access to your CMS, I make most changes myself. Anything that needs a developer comes as a short ticket with the reason and the fix.",
  ],
};

const saasReporting: Question = {
  q: 'What do you report on?',
  a: [
    'Demos and signups from organic search, next to your starting numbers. You also see how often you appear in AI answers for the searches that matter to you.',
  ],
};

export const homeQuestions = [
  reviews, selfSearch, guarantee, timing, aeo, ai, website, ownership, competitors,
];
export const localQuestions = [otherTowns, access, currentAgency, competitors];
export const saasQuestions = [lowVolume, writing, engineers, saasReporting];
