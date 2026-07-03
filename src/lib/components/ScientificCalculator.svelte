<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { evaluate, preload, type AngleMode } from '$math/scientific';
	import { formatNumber, formatPlain } from '$math/format';
	import { useI18n } from '$i18n';

	const i18n = useI18n();

	let expr = $state('');
	let caret = $state(0);
	let angle = $state<AngleMode>('deg');
	let second = $state(false);
	let preview = $state('');
	let errored = $state(false);
	let ans = $state<number | null>(null);
	let history = $state<{ expr: string; result: string }[]>([]);
	let justEvaluated = false;
	let inputEl: HTMLInputElement | null = null;

	const angleModes: AngleMode[] = ['deg', 'rad', 'grad'];
	const angleLabel: Record<AngleMode, string> = {
		deg: i18n.t.sci.deg,
		rad: i18n.t.sci.rad,
		grad: i18n.t.sci.grad
	};

	// Live result preview — silent on incomplete/invalid input.
	$effect(() => {
		const current = expr;
		const mode = angle;
		const a = ans;
		const loc = i18n.locale;
		if (!current.trim()) {
			preview = '';
			errored = false;
			return;
		}
		let cancelled = false;
		evaluate(current, mode, a !== null ? { ans: a } : {})
			.then((r) => {
				if (cancelled) return;
				errored = false;
				preview = r.value !== null ? formatNumber(r.value, loc) : r.display;
			})
			.catch(() => {
				if (!cancelled) preview = '';
			});
		return () => {
			cancelled = true;
		};
	});

	/**
	 * Caret is tracked in component state (not read back from the DOM) so a burst
	 * of keypad presses inserts in the right order before Svelte flushes. The DOM
	 * selection is realigned after the update.
	 */
	async function commit(next: string, nextCaret: number) {
		expr = next;
		caret = Math.max(0, Math.min(nextCaret, next.length));
		await tick();
		if (inputEl) {
			inputEl.focus();
			try {
				inputEl.setSelectionRange(caret, caret);
			} catch {
				/* not focusable */
			}
		}
	}

	function syncCaret() {
		if (inputEl) caret = inputEl.selectionStart ?? expr.length;
	}

	function insert(token: string) {
		let base = expr;
		let start = Math.min(caret, base.length);
		if (justEvaluated) {
			justEvaluated = false;
			if (/^[0-9.]/.test(token)) {
				base = '';
				start = 0;
			} else {
				start = base.length;
			}
		}
		commit(base.slice(0, start) + token + base.slice(start), start + token.length);
	}

	function del() {
		justEvaluated = false;
		const start = Math.min(caret, expr.length);
		if (start === 0) return;
		commit(expr.slice(0, start - 1) + expr.slice(start), start - 1);
	}

	function clearAll() {
		justEvaluated = false;
		preview = '';
		errored = false;
		commit('', 0);
	}

	async function equals() {
		const current = expr.trim();
		if (!current) return;
		try {
			const loc = i18n.locale;
			const r = await evaluate(current, angle, ans !== null ? { ans } : {});
			const display = r.value !== null ? formatNumber(r.value, loc) : r.display;
			if (!display) return;
			history = [{ expr: current, result: display }, ...history].slice(0, 24);
			persist();
			errored = false;
			if (r.value !== null && Number.isFinite(r.value)) {
				ans = r.value;
				preview = display;
				await commit(formatPlain(r.value), Number.MAX_SAFE_INTEGER);
				justEvaluated = true;
			} else {
				preview = display;
			}
		} catch {
			errored = true;
		}
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === '=') {
			event.preventDefault();
			equals();
		} else if (event.key === 'Escape') {
			event.preventDefault();
			clearAll();
		}
	}

	function persist() {
		try {
			localStorage.setItem('sci:history', JSON.stringify(history));
		} catch {
			/* storage unavailable */
		}
	}

	onMount(() => {
		preload();
		try {
			const raw = localStorage.getItem('sci:history');
			if (raw) history = JSON.parse(raw);
		} catch {
			/* ignore */
		}
	});

	interface Key {
		label: string;
		token?: string;
		action?: () => void;
		variant?: 'accent' | 'op' | 'muted' | 'danger';
	}

	// Scientific function pad (5 columns). Some labels flip when 2nd is active.
	let fnKeys: Key[] = $derived([
		{ label: '2nd', action: () => (second = !second), variant: 'muted' },
		{ label: angleLabel[angle], action: cycleAngle, variant: 'muted' },
		{ label: 'π', token: 'pi', variant: 'muted' },
		{ label: 'e', token: 'e', variant: 'muted' },
		{ label: '⌫', action: del, variant: 'muted' },

		{ label: second ? 'sin⁻¹' : 'sin', token: second ? 'asin(' : 'sin(' },
		{ label: second ? 'cos⁻¹' : 'cos', token: second ? 'acos(' : 'cos(' },
		{ label: second ? 'tan⁻¹' : 'tan', token: second ? 'atan(' : 'tan(' },
		{ label: second ? 'eˣ' : 'ln', token: second ? 'e^(' : 'ln(' },
		{ label: second ? '10ˣ' : 'log', token: second ? '10^(' : 'log(' },

		{ label: second ? 'x³' : 'x²', token: second ? '^3' : '^2' },
		{ label: 'xʸ', token: '^' },
		{ label: '√', token: 'sqrt(' },
		{ label: '∛', token: 'cbrt(' },
		{ label: '1/x', token: '1/(' },

		{ label: '(', token: '(' },
		{ label: ')', token: ')' },
		{ label: 'n!', token: '!' },
		{ label: 'mod', token: ' mod ' },
		{ label: i18n.t.common.ans, token: 'ans' }
	]);

	// Numeric pad (4 columns).
	const numKeys: Key[] = [
		{ label: i18n.t.sci.ac, action: clearAll, variant: 'danger' },
		{ label: '(', token: '(' },
		{ label: ')', token: ')' },
		{ label: '÷', token: '÷', variant: 'op' },
		{ label: '7', token: '7' },
		{ label: '8', token: '8' },
		{ label: '9', token: '9' },
		{ label: '×', token: '×', variant: 'op' },
		{ label: '4', token: '4' },
		{ label: '5', token: '5' },
		{ label: '6', token: '6' },
		{ label: '−', token: '−', variant: 'op' },
		{ label: '1', token: '1' },
		{ label: '2', token: '2' },
		{ label: '3', token: '3' },
		{ label: '+', token: '+', variant: 'op' },
		{ label: '0', token: '0' },
		{ label: '.', token: '.' },
		{ label: '⌫', action: del },
		{ label: '=', action: equals, variant: 'accent' }
	];

	function cycleAngle() {
		angle = angle === 'deg' ? 'rad' : angle === 'rad' ? 'grad' : 'deg';
	}

	function press(key: Key) {
		if (key.action) key.action();
		else if (key.token !== undefined) insert(key.token);
	}

	function variantClass(v?: Key['variant']) {
		if (v === 'accent') return 'key-accent';
		if (v === 'op') return 'text-accent font-semibold';
		if (v === 'danger') return 'text-danger';
		if (v === 'muted') return 'key-muted text-sm';
		return '';
	}

	function useHistory(item: { expr: string }) {
		justEvaluated = false;
		commit(item.expr, item.expr.length);
	}
</script>

<div class="mx-auto grid max-w-md gap-4 lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_320px]">
	<div class="card overflow-hidden p-4 sm:p-5">
		<div class="mb-3 flex items-center justify-between gap-2">
			<div class="flex gap-1" role="group" aria-label={i18n.t.sci.angleMode}>
				{#each angleModes as m (m)}
					<button
						type="button"
						class="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
						class:key-accent={angle === m}
						class:text-muted={angle !== m}
						onclick={() => (angle = m)}
					>
						{angleLabel[m]}
					</button>
				{/each}
			</div>
			<button
				type="button"
				class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors"
				class:key-accent={second}
				class:text-muted={!second}
				aria-pressed={second}
				onclick={() => (second = !second)}
			>
				{i18n.t.sci.second}
			</button>
		</div>

		<div
			class="rounded-2xl border border-border bg-surface-2/60 px-4 py-3"
			class:border-danger={errored}
		>
			<input
				bind:this={inputEl}
				bind:value={expr}
				onkeydown={onKeydown}
				onkeyup={syncCaret}
				onclick={syncCaret}
				oninput={syncCaret}
				inputmode="none"
				dir="ltr"
				spellcheck="false"
				autocomplete="off"
				aria-label={i18n.t.nav.scientific}
				placeholder="0"
				class="w-full bg-transparent text-end text-3xl font-medium tracking-tight tabular-nums outline-none placeholder:text-faint sm:text-4xl"
			/>
			<div class="h-7 text-end text-lg text-muted tabular-nums" dir="ltr">
				{#if errored}
					<span class="text-danger">{i18n.t.common.error}</span>
				{:else if preview}
					<span>= {preview}</span>
				{/if}
			</div>
		</div>

		<div class="mt-4 grid grid-cols-5 gap-2">
			{#each fnKeys as key, i (i)}
				<button
					type="button"
					class={`key h-11 text-[13px] ${variantClass(key.variant)}`}
					onclick={() => press(key)}
				>
					{key.label}
				</button>
			{/each}
		</div>

		<div class="mt-2 grid grid-cols-4 gap-2">
			{#each numKeys as key, i (i)}
				<button
					type="button"
					class={`key h-14 text-lg ${variantClass(key.variant)}`}
					onclick={() => press(key)}
				>
					{key.label}
				</button>
			{/each}
		</div>

		<p class="mt-3 text-center text-xs text-faint">{i18n.t.sci.keyboardHint}</p>
	</div>

	<aside class="card flex max-h-[520px] flex-col p-4">
		<div class="mb-2 flex items-center justify-between">
			<h2 class="text-sm font-semibold">{i18n.t.sci.historyTitle}</h2>
			{#if history.length}
				<button
					type="button"
					class="text-xs text-faint transition-colors hover:text-danger"
					onclick={() => {
						history = [];
						persist();
					}}
				>
					{i18n.t.common.clear}
				</button>
			{/if}
		</div>
		{#if history.length === 0}
			<p class="my-auto text-center text-sm text-faint">{i18n.t.sci.historyEmpty}</p>
		{:else}
			<ul class="flex flex-col gap-1 overflow-y-auto">
				{#each history as item, i (i)}
					<li>
						<button
							type="button"
							class="w-full rounded-xl px-3 py-2 text-end transition-colors hover:bg-surface-2"
							onclick={() => useHistory(item)}
						>
							<span class="block truncate text-xs text-muted" dir="ltr">{item.expr}</span>
							<span class="block truncate text-base font-medium tabular-nums" dir="ltr"
								>= {item.result}</span
							>
						</button>
					</li>
				{/each}
			</ul>
		{/if}
	</aside>
</div>
