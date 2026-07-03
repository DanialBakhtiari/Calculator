<script lang="ts">
	import { useI18n } from '$i18n';
	import { SITE } from '$lib/config';

	const i18n = useI18n();
	const year = 2025;
</script>

<footer class="border-t border-border/70">
	<div
		class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row"
	>
		<p class="text-muted">
			<span class="text-gradient font-medium">{SITE.author}</span>
			<span class="mx-1 text-faint">—</span>
			{i18n.t.footer.designedBy}
		</p>

		<div class="flex items-center gap-5">
			<a
				href={SITE.authorUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
			>
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="9" />
					<path d="M3 12h18M12 3c2.5 2.7 3.8 5.8 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.8-3.8-9S9.5 5.7 12 3Z" />
				</svg>
				{i18n.t.footer.website}
			</a>
			<a
				href={SITE.github}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
			>
				<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5.1 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 4-2.4 4.8-4.6 5.1.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.3 6.8-5.1 6.8-9.6C22 6.6 17.5 2 12 2Z" />
				</svg>
				{i18n.t.footer.source}
			</a>
		</div>
	</div>
	<div class="border-t border-border/50 py-3 text-center text-xs text-faint">
		© {year} {SITE.author}. {i18n.t.footer.rights}
	</div>
</footer>
