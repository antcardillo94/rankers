export interface NavLink {
  label: string;
  href: string;
}

export const pageLinks: NavLink[] = [
  { label: 'Local SEO', href: '/local-seo/' },
  { label: 'SaaS SEO', href: '/saas-seo/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
];

/** The main menu and footer also point to the AI search section on the homepage. */
export const headerLinks: NavLink[] = pageLinks.toSpliced(2, 0, { label: 'AI Search', href: '/#ai-search' });

export const reviewLink: NavLink = { label: 'Get a free review', href: '/free-seo-review/' };

export const footerLinks: NavLink[] = [
  ...headerLinks,
  { label: 'Local SEO pricing', href: '/local-seo/pricing/' },
  { label: 'SaaS SEO pricing', href: '/saas-seo/pricing/' },
  reviewLink,
];

/** Added to the header and footer only once a published entry exists. */
export const collectionLinks = {
  blog: { label: 'Blog', href: '/blog/' },
} satisfies Record<string, NavLink>;
