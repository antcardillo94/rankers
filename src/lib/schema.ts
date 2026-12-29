import type { Industry } from '../data/industries/types';
import { site } from '../config/site';
import { lastChanged, type Post } from './content';
import { plansFor, planTitle, services, type ServiceId } from '../data/pricing';

const orgId = `${site.url}/#organization`;
const personId = `${site.url}/#anthony`;

export const organization = {
  '@type': 'Organization',
  '@id': orgId,
  name: site.name,
  url: `${site.url}/`,
  email: site.email,
  description: site.description,
  logo: `${site.url}/icon-512.png`,
  founder: { '@id': personId },
};

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.owner,
  jobTitle: 'SEO consultant',
  url: `${site.url}/about/`,
  worksFor: { '@id': orgId },
  ...(site.photo && { image: `${site.url}${site.photo.src}` }),
  ...(site.linkedin && { sameAs: [site.linkedin] }),
};

export const service = (id: ServiceId, path: string) => ({
  '@type': 'Service',
  name: services[id].name,
  serviceType: 'Search engine optimization',
  description: services[id].blurb,
  url: `${site.url}${path}`,
  provider: { '@id': orgId },
  offers: plansFor(id).map((plan) => ({
    '@type': 'Offer',
    name: planTitle(plan),
    description: plan.description,
    url: `${site.url}${services[id].pricingPath}`,
    price: plan.price,
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: plan.price,
      priceCurrency: 'USD',
      unitText: 'month',
    },
  })),
});

/** SEO sold to one trade. Rankers is the provider and the trade is the audience. */
export const industryService = ({ slug, seo }: Industry) => ({
  ...service('local', `/${slug}/`),
  name: seo.serviceName,
  description: seo.description,
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', audienceType: seo.audience },
});

export const article = (post: Post, url: string, image: string, description: string) => ({
  '@type': 'BlogPosting',
  '@id': `${url}#article`,
  headline: post.data.title,
  description,
  image,
  datePublished: post.data.published.toISOString(),
  dateModified: lastChanged(post).toISOString(),
  author: post.data.author === site.owner ? { '@id': personId } : { '@type': 'Person', name: post.data.author },
  publisher: { '@id': orgId },
  mainEntityOfPage: url,
  wordCount: post.words,
  inLanguage: 'en',
  ...(post.data.category && { articleSection: post.data.category }),
  ...(post.data.tags.length && { keywords: post.data.tags.join(', ') }),
});

export const breadcrumbs = (trail: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    item: `${site.url}${item.href}`,
  })),
});
