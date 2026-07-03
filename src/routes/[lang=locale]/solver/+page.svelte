<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import EquationSolver from '$components/EquationSolver.svelte';
	import { SITE } from '$lib/config';

	let { data } = $props();

	const title = $derived(`${data.t.nav.solver} — ${data.t.app.name}`);
	const description = $derived(data.t.nav.solverDesc);

	const jsonld = $derived({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: title,
		description,
		url: `${SITE.url}/${data.locale}/solver/`,
		applicationCategory: 'EducationalApplication',
		operatingSystem: 'Any',
		browserRequirements: 'Requires JavaScript',
		inLanguage: data.locale,
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		author: { '@type': 'Person', name: SITE.author, url: SITE.authorUrl }
	});
</script>

<Seo {title} {description} locale={data.locale} slug="solver" {jsonld} />

<EquationSolver />
