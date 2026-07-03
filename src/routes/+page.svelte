<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { DEFAULT_LOCALE, isLocale } from '$i18n';
	import { SITE } from '$lib/config';

	function preferredLocale(): string {
		try {
			const saved = localStorage.getItem('locale');
			if (saved && isLocale(saved)) return saved;
			const nav = navigator.language?.slice(0, 2).toLowerCase();
			if (nav && isLocale(nav)) return nav;
		} catch {
			/* storage unavailable */
		}
		return DEFAULT_LOCALE;
	}

	onMount(() => {
		void goto(`${base}/${preferredLocale()}/`, { replaceState: true });
	});
</script>

<svelte:head>
	<title>Precision — Engineering Calculator, Solver & Converters</title>
	<meta http-equiv="refresh" content={`0; url=${base}/en/`} />
	<link rel="canonical" href={`${SITE.url}/en/`} />
	<link rel="alternate" hreflang="en" href={`${SITE.url}/en/`} />
	<link rel="alternate" hreflang="fa" href={`${SITE.url}/fa/`} />
	<link rel="alternate" hreflang="x-default" href={`${SITE.url}/en/`} />
</svelte:head>

<noscript>
	<div style="padding:2rem;text-align:center;font-family:system-ui">
		<a href={`${base}/en/`}>English</a> &nbsp;·&nbsp; <a href={`${base}/fa/`}>فارسی</a>
	</div>
</noscript>
