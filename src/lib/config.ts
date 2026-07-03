/**
 * Site-wide constants. Update `url` to the final deployment origin — it is used
 * for canonical links, Open Graph tags, hreflang alternates and the sitemap.
 */
export const SITE = {
	url: 'https://tools.danialbakhtiari.com/calculator',
	name: 'Precision',
	author: 'Danial Bakhtiari',
	authorUrl: 'https://danialbakhtiari.com',
	github: 'https://github.com/DanialBakhtiari/calculator'
} as const;

/** Route slugs for the three calculator modes, shared by nav and SEO. */
export const MODES = ['scientific', 'solver', 'probability'] as const;
export type Mode = (typeof MODES)[number];
