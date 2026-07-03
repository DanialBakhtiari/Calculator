<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import ProbabilityConverter from '$components/ProbabilityConverter.svelte';
	import { SITE } from '$lib/config';

	let { data } = $props();

	const title = $derived(`${data.t.nav.tools} — ${data.t.app.name}`);
	const description = $derived(data.t.nav.toolsDesc);

	const jsonld = $derived({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: title,
		description,
		url: `${SITE.url}/${data.locale}/probability/`,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		browserRequirements: 'Requires JavaScript',
		inLanguage: data.locale,
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		author: { '@type': 'Person', name: SITE.author, url: SITE.authorUrl }
	});
</script>

<Seo {title} {description} locale={data.locale} slug="probability" {jsonld} />

<header class="mb-6 text-center">
	<h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">{data.t.nav.tools}</h1>
	<p class="mt-1 text-muted">{data.t.nav.toolsDesc}</p>
</header>

<ProbabilityConverter />
