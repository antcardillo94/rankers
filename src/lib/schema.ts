import { site } from '../config/site';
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

export const breadcrumbs = (trail: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    item: `${site.url}${item.href}`,
  })),
});
