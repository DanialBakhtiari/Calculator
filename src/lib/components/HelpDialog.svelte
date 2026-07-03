<script lang="ts">
	import { helpOpen } from '$lib/help';
	import { useI18n } from '$i18n';

	const i18n = useI18n();
	let dialog = $state<HTMLDialogElement | null>(null);

	$effect(() => {
		const d = dialog;
		if (!d) return;
		if ($helpOpen && !d.open) d.showModal();
		else if (!$helpOpen && d.open) d.close();
	});

	const sections = $derived([
		{ n: '1', title: i18n.t.help.sci, body: i18n.t.help.sciBody },
		{ n: '2', title: i18n.t.help.solver, body: i18n.t.help.solverBody },
		{ n: '3', title: i18n.t.help.tools, body: i18n.t.help.toolsBody },
		{ n: '★', title: i18n.t.help.installTitle, body: i18n.t.help.installBody }
	]);
</script>

<dialog
	bind:this={dialog}
	onclose={() => helpOpen.set(false)}
	onclick={(e) => {
		if (e.target === dialog) helpOpen.set(false);
	}}
	class="help-dialog w-[min(32rem,92vw)] rounded-3xl border border-border bg-surface p-0 text-fg shadow-[var(--shadow-lg)]"
>
	<div class="max-h-[85vh] overflow-y-auto p-6">
		<div class="mb-4 flex items-start justify-between gap-4">
			<div>
				<h2 class="text-xl font-semibold tracking-tight">{i18n.t.help.title}</h2>
				<p class="mt-1 text-sm text-muted">{i18n.t.help.subtitle}</p>
			</div>
			<button
				type="button"
				class="key key-muted grid h-9 w-9 shrink-0 place-items-center rounded-xl"
				onclick={() => helpOpen.set(false)}
				aria-label={i18n.t.common.close}
			>
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
					<path d="M6 6l12 12M18 6L6 18" />
				</svg>
			</button>
		</div>

		<ul class="flex flex-col gap-3">
			{#each sections as s (s.n)}
				<li class="flex gap-3 rounded-2xl bg-surface-2/60 p-3.5">
					<span
						class="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-semibold text-accent-fg"
						style="background:var(--grad-accent)"
					>
						{s.n}
					</span>
					<div>
						<h3 class="text-sm font-semibold">{s.title}</h3>
						<p class="mt-0.5 text-sm leading-relaxed text-muted">{s.body}</p>
					</div>
				</li>
			{/each}
		</ul>

		<button
			type="button"
			class="key key-accent mt-5 h-11 w-full font-semibold"
			onclick={() => helpOpen.set(false)}
		>
			{i18n.t.help.gotIt}
		</button>
	</div>
</dialog>

<style>
	dialog {
		margin: auto;
	}
	dialog::backdrop {
		background: rgba(2, 4, 8, 0.55);
		backdrop-filter: blur(4px);
	}
	dialog[open] {
		animation: pop 0.18s ease-out;
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: translateY(8px) scale(0.98);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		dialog[open] {
			animation: none;
		}
	}
</style>
