<script lang="ts">
	import { onMount } from 'svelte';
	import { runSolver, preload, type SolverOp, type SolverResult } from '$math/solver';
	import { useI18n } from '$i18n';

	const i18n = useI18n();

	let op = $state<SolverOp>('solve');
	let expr = $state('x^2 - 5x + 6 = 0');
	let variable = $state('x');
	let result = $state<SolverResult | null>(null);
	let error = $state('');
	let loading = $state(false);
	let copied = $state(false);

	const needsVar = $derived(op === 'solve' || op === 'derivative' || op === 'integral');

	let opList: { id: SolverOp; label: string }[] = $derived([
		{ id: 'solve', label: i18n.t.solver.op.solve },
		{ id: 'derivative', label: i18n.t.solver.op.derivative },
		{ id: 'integral', label: i18n.t.solver.op.integral },
		{ id: 'simplify', label: i18n.t.solver.op.simplify },
		{ id: 'expand', label: i18n.t.solver.op.expand },
		{ id: 'factor', label: i18n.t.solver.op.factor }
	]);

	const examples: { op: SolverOp; expr: string }[] = [
		{ op: 'solve', expr: 'x^2 - 5x + 6 = 0' },
		{ op: 'solve', expr: '2x + 10 = 0' },
		{ op: 'derivative', expr: 'sin(x) * x^2' },
		{ op: 'integral', expr: '1/x' },
		{ op: 'factor', expr: 'x^2 - 9' }
	];

	async function run() {
		const raw = expr.trim();
		if (!raw) {
			result = null;
			error = '';
			return;
		}
		loading = true;
		error = '';
		try {
			result = await runSolver(op, raw, variable.trim() || 'x');
		} catch (e) {
			result = null;
			const msg = e instanceof Error ? e.message : '';
			error = msg === 'nosolutions' ? i18n.t.solver.noRealSolutions : i18n.t.solver.errUnsolvable;
		} finally {
			loading = false;
		}
	}

	function selectOp(next: SolverOp) {
		op = next;
		run();
	}

	function useExample(ex: { op: SolverOp; expr: string }) {
		op = ex.op;
		expr = ex.expr;
		variable = 'x';
		run();
	}

	async function copyResult() {
		if (!result) return;
		const text = result.items
			.map((it) => it.value + (it.approx ? `  ≈ ${it.approx}` : ''))
			.join('\n');
		try {
			await navigator.clipboard.writeText(text);
			copied = true;
			setTimeout(() => (copied = false), 1500);
		} catch {
			/* clipboard blocked */
		}
	}

	onMount(() => {
		preload();
		run();
	});
</script>

<div class="mx-auto max-w-3xl">
	<header class="mb-5">
		<h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">{i18n.t.solver.title}</h1>
		<p class="mt-1 text-muted">{i18n.t.solver.subtitle}</p>
	</header>

	<div class="card p-4 sm:p-6">
		<span class="mb-2 block text-sm font-medium text-muted">{i18n.t.solver.operation}</span>
		<div class="flex flex-wrap gap-2">
			{#each opList as item (item.id)}
				<button
					type="button"
					class="rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors"
					class:key-accent={op === item.id}
					class:border-transparent={op === item.id}
					class:border-border={op !== item.id}
					class:text-muted={op !== item.id}
					class:hover:text-fg={op !== item.id}
					onclick={() => selectOp(item.id)}
				>
					{item.label}
				</button>
			{/each}
		</div>

		<div class="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
			<div>
				<label for="solver-expr" class="mb-1.5 block text-sm font-medium text-muted">
					{i18n.t.solver.expression}
				</label>
				<input
					id="solver-expr"
					bind:value={expr}
					onkeydown={(e) => e.key === 'Enter' && run()}
					dir="ltr"
					spellcheck="false"
					autocomplete="off"
					placeholder={op === 'solve' ? i18n.t.solver.placeholderSolve : i18n.t.solver.placeholderExpr}
					class="field text-lg tabular-nums"
				/>
			</div>
			{#if needsVar}
				<div class="sm:w-24">
					<label for="solver-var" class="mb-1.5 block text-sm font-medium text-muted">
						{i18n.t.solver.variable}
					</label>
					<input
						id="solver-var"
						bind:value={variable}
						onkeydown={(e) => e.key === 'Enter' && run()}
						dir="ltr"
						spellcheck="false"
						autocomplete="off"
						maxlength="3"
						class="field text-center text-lg"
					/>
				</div>
			{/if}
		</div>

		<button
			type="button"
			class="key key-accent mt-4 h-12 w-full text-base font-semibold"
			onclick={run}
			disabled={loading}
		>
			{#if loading}
				<span
					class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
					aria-hidden="true"
				></span>
			{:else}
				{i18n.t.common.solve}
			{/if}
		</button>

		<div class="mt-4">
			<span class="mb-2 block text-xs font-medium text-faint">{i18n.t.common.examples}</span>
			<div class="flex flex-wrap gap-2">
				{#each examples as ex (ex.expr)}
					<button
						type="button"
						class="chip transition-colors hover:border-accent hover:text-fg"
						dir="ltr"
						onclick={() => useExample(ex)}
					>
						{ex.expr}
					</button>
				{/each}
			</div>
		</div>
	</div>

	{#if error}
		<div class="card mt-4 border-danger/40 p-4 text-danger">{error}</div>
	{:else if result}
		<div class="card mt-4 p-4 sm:p-6">
			<div class="mb-3 flex items-center justify-between">
				<h2 class="text-sm font-semibold text-muted">
					{result.kind === 'solutions' ? i18n.t.solver.solutions : i18n.t.solver.result}
				</h2>
				<button
					type="button"
					class="chip transition-colors hover:text-accent"
					onclick={copyResult}
				>
					{copied ? i18n.t.common.copied : i18n.t.common.copy}
				</button>
			</div>
			<ul class="flex flex-col gap-2" dir="ltr">
				{#each result.items as item, i (i)}
					<li class="rounded-xl bg-surface-2/60 px-4 py-3">
						<span class="block text-lg font-medium tabular-nums text-fg">{item.value}</span>
						{#if item.approx}
							<span class="mt-0.5 block text-sm text-muted">≈ {item.approx}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>
