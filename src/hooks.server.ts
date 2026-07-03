import type { Handle } from '@sveltejs/kit';

const RTL_LOCALES = new Set(['fa']);

/**
 * Stamp the correct `lang` and `dir` attributes onto the prerendered <html>
 * element for every route so the document is correct for screen readers and
 * search engines before any JavaScript runs.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const lang = event.params.lang === 'fa' ? 'fa' : 'en';
	const dir = RTL_LOCALES.has(lang) ? 'rtl' : 'ltr';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang).replace('%dir%', dir)
	});
};
