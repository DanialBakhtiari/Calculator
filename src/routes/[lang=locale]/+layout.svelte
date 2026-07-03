<script lang="ts">
	import { onMount } from 'svelte';
	import { setI18n } from '$i18n';
	import { theme } from '$lib/theme';
	import { helpOpen } from '$lib/help';
	import Header from '$components/Header.svelte';
	import Footer from '$components/Footer.svelte';
	import HelpDialog from '$components/HelpDialog.svelte';

	let { data, children } = $props();

	// Reactive i18n context: getters always read the latest load data, so the
	// value stays correct when the user switches locale without a full reload.
	setI18n({
		get locale() {
			return data.locale;
		},
		get dir() {
			return data.dir;
		},
		get t() {
			return data.t;
		}
	});

	onMount(() => {
		theme.init();
		try {
			if (!localStorage.getItem('help:seen')) {
				helpOpen.set(true);
				localStorage.setItem('help:seen', '1');
			}
		} catch {
			/* storage unavailable */
		}
	});

	$effect(() => {
		document.documentElement.lang = data.locale;
		document.documentElement.dir = data.dir;
	});
</script>

<div class="flex min-h-dvh flex-col">
	<Header />
	<main class="w-full flex-1">
		<div class="mx-auto w-full max-w-5xl px-4 py-6 sm:py-10">
			{@render children()}
		</div>
	</main>
	<Footer />
	<HelpDialog />
</div>
