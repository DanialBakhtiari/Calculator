import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: true,
			strict: true
		}),
		prerender: {
			handleHttpError: 'warn',
			handleMissingId: 'warn'
		},
		// Deployed under a subpath (tools.danialbakhtiari.com/calculator).
		// Set to '' if you later move it to a domain root.
		paths: {
			base: '/calculator'
		},
		alias: {
			$math: 'src/lib/math',
			$components: 'src/lib/components',
			$i18n: 'src/lib/i18n'
		}
	}
};

export default config;
