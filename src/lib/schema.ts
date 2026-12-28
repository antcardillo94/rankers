import { site } from '../config/site';
import type { Offer } from '../config/offers';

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
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'RI', addressCountry: 'US' },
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

export const service = (offer: Offer, path: string, areaServed?: string[]) => ({
  '@type': 'Service',
  name: offer.name,
  serviceType: 'Search engine optimization',
  url: `${site.url}${path}`,
  provider: { '@id': orgId },
  audience: { '@type': 'BusinessAudience', name: offer.audience },
  ...(areaServed && { areaServed }),
  offers: {
    '@type': 'Offer',
    priceCurrency: 'USD',
    price: offer.price,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: offer.price,
      priceCurrency: 'USD',
      unitText: 'month',
    },
  },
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
