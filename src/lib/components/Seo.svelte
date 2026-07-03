<script lang="ts">
	import { SITE } from '$lib/config';
	import type { Locale } from '$i18n';

	let {
		title,
		description,
		locale,
		slug = '',
		jsonld
	}: {
		title: string;
		description: string;
		locale: Locale;
		slug?: string;
		jsonld?: Record<string, unknown> | Record<string, unknown>[];
	} = $props();

	const suffix = $derived(slug ? `${slug}/` : '');
	const enUrl = $derived(`${SITE.url}/en/${suffix}`);
	const faUrl = $derived(`${SITE.url}/fa/${suffix}`);
	const canonical = $derived(locale === 'fa' ? faUrl : enUrl);
	const ld = $derived(jsonld ? JSON.stringify(jsonld) : '');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="fa" href={faUrl} />
	<link rel="alternate" hreflang="x-default" href={enUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={locale === 'fa' ? 'fa_IR' : 'en_US'} />
	<meta property="og:locale:alternate" content={locale === 'fa' ? 'en_US' : 'fa_IR'} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	{#if ld}
		{@html `<script type="application/ld+json">${ld}</` + `script>`}
	{/if}
</svelte:head>
