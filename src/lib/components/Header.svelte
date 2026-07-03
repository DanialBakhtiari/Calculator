<script lang="ts">
	import { page } from '$app/state';
	import { base } from '$app/paths';
	import { useI18n } from '$i18n';
	import { helpOpen } from '$lib/help';
	import ThemeToggle from './ThemeToggle.svelte';
	import LangToggle from './LangToggle.svelte';
	import InstallButton from './InstallButton.svelte';

	const i18n = useI18n();

	const modes = $derived([
		{ slug: '', label: i18n.t.nav.scientific, key: 'sci' },
		{ slug: 'solver', label: i18n.t.nav.solver, key: 'solver' },
		{ slug: 'probability', label: i18n.t.nav.tools, key: 'prob' }
	]);

	const activeSlug = $derived.by(() => {
		const parts = page.url.pathname.slice(base.length).replace(/\/+$/, '').split('/');
		return parts[2] ?? '';
	});

	const href = (slug: string) => `${base}/${i18n.locale}/${slug ? slug + '/' : ''}`;
</script>

{#snippet icon(key: string)}
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		{#if key === 'sci'}
			<path d="M3 13h2l2.6 6L11 5h10" />
		{:else if key === 'solver'}
			<path d="M5 7l6 10M11 7l-6 10" />
			<path d="M14 10h6M14 14h6" />
		{:else}
			<path d="M3 18c4 0 5-11 9-11s5 11 9 11" />
			<path d="M2 18h20" />
		{/if}
	</svg>
{/snippet}

<header class="sticky top-0 z-30 border-b border-border/70 bg-bg/70 backdrop-blur-xl">
	<div class="mx-auto max-w-5xl px-4">
		<div class="flex h-16 items-center justify-between gap-3">
			<a href={href('')} class="flex items-center gap-2.5" aria-label={i18n.t.app.name}>
				<span
					class="grid h-9 w-9 place-items-center rounded-xl text-white shadow-[0_8px_20px_-8px_var(--accent)]"
					style="background:var(--grad-accent)"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M3 13h2.4l2.8 6L12 4h9" />
					</svg>
				</span>
				<span class="flex flex-col leading-tight">
					<span class="text-[15px] font-semibold tracking-tight">{i18n.t.app.name}</span>
					<span class="hidden text-[11px] text-muted sm:block">{i18n.t.app.tagline}</span>
				</span>
			</a>

			<div class="flex items-center gap-2">
				<InstallButton />
				<button
					type="button"
					class="key key-muted grid h-10 w-10 place-items-center rounded-xl"
					onclick={() => helpOpen.set(true)}
					aria-label={i18n.t.a11y.help}
					title={i18n.t.a11y.help}
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="9" />
						<path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 1.9-2.5 3.4" />
						<path d="M12 17.1h.01" />
					</svg>
				</button>
				<LangToggle />
				<ThemeToggle />
			</div>
		</div>

		<nav class="pb-3" aria-label={i18n.t.a11y.primaryNav}>
			<div class="flex gap-1 rounded-2xl border border-border bg-surface/50 p-1">
				{#each modes as m (m.slug)}
					{@const active = activeSlug === m.slug}
					<a
						href={href(m.slug)}
						aria-current={active ? 'page' : undefined}
						class="flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
						class:key-accent={active}
						class:text-muted={!active}
						class:hover:bg-surface-2={!active}
						class:hover:text-fg={!active}
					>
						{@render icon(m.key)}
						<span>{m.label}</span>
					</a>
				{/each}
			</div>
		</nav>
	</div>
</header>
