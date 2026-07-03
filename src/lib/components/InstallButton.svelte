<script lang="ts">
	import { onMount } from 'svelte';
	import { useI18n } from '$i18n';

	interface BeforeInstallPromptEvent extends Event {
		prompt: () => Promise<void>;
		userChoice: Promise<{ outcome: string }>;
	}

	const i18n = useI18n();
	let deferred = $state<BeforeInstallPromptEvent | null>(null);

	onMount(() => {
		const onPrompt = (event: Event) => {
			event.preventDefault();
			deferred = event as BeforeInstallPromptEvent;
		};
		const onInstalled = () => (deferred = null);
		window.addEventListener('beforeinstallprompt', onPrompt);
		window.addEventListener('appinstalled', onInstalled);
		return () => {
			window.removeEventListener('beforeinstallprompt', onPrompt);
			window.removeEventListener('appinstalled', onInstalled);
		};
	});

	async function install() {
		if (!deferred) return;
		await deferred.prompt();
		try {
			await deferred.userChoice;
		} catch {
			/* dismissed */
		}
		deferred = null;
	}
</script>

{#if deferred}
	<button
		type="button"
		class="key key-accent hidden h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium sm:inline-flex"
		onclick={install}
		aria-label={i18n.t.a11y.install}
	>
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
		</svg>
		{i18n.t.a11y.install}
	</button>
{/if}
