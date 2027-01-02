/**
 * Owner facts. Never publish where Anthony is based.
 * Only confirmed facts belong here.
 * Leave a value undefined and the element that uses it disappears from the site.
 */
interface Image {
  /** Path under /public, for example "/images/anthony.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Site {
  name: string;
  url: string;
  owner: string;
  email: string;
  booking: string;
  description: string;
  /** Shown in the footer. */
  tagline: string;
  experience: string;
  result?: {
    sentence: string;
    evidence?: Image & { caption: string; period?: string };
  };
  localResult?: { figure: string; label: string; title: string; sentence: string };
  /** Shown at 4:5. */
  photo?: Image;
  linkedin?: string;
  /** I take one client per trade in each area. Set to false to hide the claim on industry pages. */
  exclusivity: boolean;
  /** Industry audits come with a video walkthrough. */
  auditVideo: boolean;
  testimonials: { quote: string; name: string; role: string }[];
  form: { action: string; accessKey: string };
  googleNotice: string;
}

export const site: Site = {
  name: 'Rankers.so',
  url: 'https://rankers.so',
  owner: 'Anthony',
  email: 'hello@rankers.so',
  booking: 'https://cal.com/anthony-cardillo',
  description: 'SEO for local service businesses and SaaS companies.',
  tagline: 'SEO and AI search for local service businesses and SaaS companies.',
  experience: "I’ve spent the past seven years working on SEO and content for B2B SaaS.",
  result: {
    sentence:
      'I led content at a SaaS company as organic traffic grew from 90K to over 300K monthly visits.',
    evidence: undefined,
  },
  localResult: {
    figure: '$30K+',
    label: 'New business booked within 90 days',
    title: 'I helped an electrician who was starting from zero.',
    sentence: 'They were overflowing with leads and booked over $30K in new business within 90 days of starting with me.',
  },
  photo: undefined,
  linkedin: undefined,
  exclusivity: true,
  auditVideo: false,
  testimonials: [],
  form: {
    action: 'https://api.web3forms.com/submit',
    // Web3Forms access keys are public by design. Never commit any other key.
    accessKey: 'de05fe62-21ed-4aff-97b7-75ea664a0c7c',
  },
  googleNotice: 'https://support.google.com/business/answer/7163406',
};
