export interface NavLink {
  label: string;
  href: string;
}

export const headerLinks: NavLink[] = [
  { label: 'Local SEO', href: '/local-seo/' },
  { label: 'SaaS SEO', href: '/saas-seo/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
];

export const reviewLink: NavLink = { label: 'Free SEO review', href: '/free-seo-review/' };

export const footerLinks: NavLink[] = [...headerLinks, reviewLink];

/** Added to the header and footer only once a published entry exists. */
export const collectionLinks = {
  work: { label: 'Work', href: '/work/' },
  blog: { label: 'Blog', href: '/blog/' },
} satisfies Record<string, NavLink>;
