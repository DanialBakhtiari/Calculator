// Seed one prerendered tree per locale; the crawler reaches the nested
// Solver and Probability routes from the links in the header.
export function entries() {
	return [{ lang: 'en' }, { lang: 'fa' }];
}
