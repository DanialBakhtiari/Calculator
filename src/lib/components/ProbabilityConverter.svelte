<script lang="ts">
	import { useI18n } from '$i18n';
	import { formatNumber, toLocaleDigits } from '$math/format';
	import {
		factorial,
		permutations,
		combinations,
		binomialPmf,
		binomialCdf,
		normalPdf,
		normalCdf,
		zScore
	} from '$math/probability';
	import { categories, getCategory, convert } from '$math/units';

	const i18n = useI18n();

	let tab = $state<'probability' | 'converter'>('probability');

	const num = (s: string) => {
		const v = parseFloat(s);
		return Number.isFinite(v) ? v : NaN;
	};
	const show = (v: number) => (Number.isNaN(v) ? '—' : formatNumber(v, i18n.locale));

	function gcd(a: number, b: number): number {
		a = Math.abs(a);
		b = Math.abs(b);
		while (b) [a, b] = [b, a % b];
		return a || 1;
	}

	/* ---- Combinatorics ---- */
	let facN = $state('6');
	let permN = $state('10');
	let permR = $state('3');
	let combN = $state('10');
	let combR = $state('3');

	/* ---- Simple probability ---- */
	let favorable = $state('13');
	let total = $state('52');
	const pProb = $derived(num(total) > 0 ? num(favorable) / num(total) : NaN);
	const odds = $derived.by(() => {
		const f = num(favorable);
		const t = num(total);
		if (!Number.isFinite(f) || !Number.isFinite(t) || t < f || f < 0) return '—';
		const g = gcd(f, t - f);
		return toLocaleDigits(`${(f / g).toString()} : ${((t - f) / g).toString()}`, i18n.locale);
	});

	/* ---- Binomial ---- */
	let binN = $state('10');
	let binK = $state('4');
	let binP = $state('0.5');
	const bN = $derived(num(binN));
	const bK = $derived(num(binK));
	const bP = $derived(num(binP));

	/* ---- Normal ---- */
	let normX = $state('1.5');
	let normMu = $state('0');
	let normSigma = $state('1');
	const nX = $derived(num(normX));
	const nMu = $derived(num(normMu));
	const nSig = $derived(num(normSigma));

	/* ---- Converter ---- */
	let catId = $state('length');
	let fromUnit = $state('m');
	let toUnit = $state('ft');
	let inputValue = $state('1');
	const category = $derived(getCategory(catId) ?? categories[0]);
	const converted = $derived(convert(catId, num(inputValue), fromUnit, toUnit));
	const toSymbol = $derived(category.units.find((x) => x.id === toUnit)?.symbol ?? '');

	function changeCategory(id: string) {
		catId = id;
		const c = getCategory(id);
		if (!c) return;
		fromUnit = c.units[0].id;
		toUnit = c.units[1]?.id ?? c.units[0].id;
	}

	function swapUnits() {
		[fromUnit, toUnit] = [toUnit, fromUnit];
	}
</script>

<div class="mx-auto max-w-3xl">
	<div class="mb-5 flex gap-1 rounded-2xl border border-border bg-surface/50 p-1">
		<button
			type="button"
			class="flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
			class:key-accent={tab === 'probability'}
			class:text-muted={tab !== 'probability'}
			onclick={() => (tab = 'probability')}
		>
			{i18n.t.prob.tabProbability}
		</button>
		<button
			type="button"
			class="flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
			class:key-accent={tab === 'converter'}
			class:text-muted={tab !== 'converter'}
			onclick={() => (tab = 'converter')}
		>
			{i18n.t.prob.tabConverter}
		</button>
	</div>

	{#snippet numInput(id: string, label: string, value: () => string, set: (v: string) => void)}
		<label class="block">
			<span class="mb-1 block text-xs font-medium text-muted">{label}</span>
			<input
				{id}
				value={value()}
				oninput={(e) => set(e.currentTarget.value)}
				inputmode="decimal"
				dir="ltr"
				spellcheck="false"
				autocomplete="off"
				class="field text-center tabular-nums"
			/>
		</label>
	{/snippet}

	{#snippet stat(label: string, value: string)}
		<div class="rounded-xl bg-surface-2/60 px-3 py-2">
			<div class="text-xs text-muted">{label}</div>
			<div class="text-lg font-semibold tabular-nums" dir="ltr">{value}</div>
		</div>
	{/snippet}

	{#if tab === 'probability'}
		<div class="grid gap-4 sm:grid-cols-2">
			<!-- Factorial -->
			<section class="card p-4">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.factorial}</h3>
				<div class="grid grid-cols-2 items-end gap-3">
					{@render numInput('fac-n', i18n.t.prob.n, () => facN, (v) => (facN = v))}
					{@render stat('n!', show(factorial(num(facN))))}
				</div>
			</section>

			<!-- Permutations -->
			<section class="card p-4">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.permutations}</h3>
				<div class="grid grid-cols-3 items-end gap-3">
					{@render numInput('perm-n', i18n.t.prob.n, () => permN, (v) => (permN = v))}
					{@render numInput('perm-r', i18n.t.prob.r, () => permR, (v) => (permR = v))}
					{@render stat(i18n.t.prob.nPr, show(permutations(num(permN), num(permR))))}
				</div>
			</section>

			<!-- Combinations -->
			<section class="card p-4">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.combinations}</h3>
				<div class="grid grid-cols-3 items-end gap-3">
					{@render numInput('comb-n', i18n.t.prob.n, () => combN, (v) => (combN = v))}
					{@render numInput('comb-r', i18n.t.prob.r, () => combR, (v) => (combR = v))}
					{@render stat(i18n.t.prob.nCr, show(combinations(num(combN), num(combR))))}
				</div>
			</section>

			<!-- Simple probability -->
			<section class="card p-4">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.basic}</h3>
				<div class="grid grid-cols-2 gap-3">
					{@render numInput('p-fav', i18n.t.prob.favorable, () => favorable, (v) => (favorable = v))}
					{@render numInput('p-tot', i18n.t.prob.total, () => total, (v) => (total = v))}
				</div>
				<div class="mt-3 grid grid-cols-3 gap-2">
					{@render stat(i18n.t.prob.probability, show(pProb))}
					{@render stat(i18n.t.prob.percent, Number.isNaN(pProb) ? '—' : show(pProb * 100) + '%')}
					{@render stat(i18n.t.prob.odds, odds)}
				</div>
			</section>

			<!-- Binomial -->
			<section class="card p-4 sm:col-span-2">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.binomial}</h3>
				<div class="grid grid-cols-3 gap-3">
					{@render numInput('bin-n', i18n.t.prob.trials, () => binN, (v) => (binN = v))}
					{@render numInput('bin-k', i18n.t.prob.successes, () => binK, (v) => (binK = v))}
					{@render numInput('bin-p', i18n.t.prob.successProb, () => binP, (v) => (binP = v))}
				</div>
				<div class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
					{@render stat(i18n.t.prob.exactly, show(binomialPmf(bN, bK, bP)))}
					{@render stat(i18n.t.prob.atMost, show(binomialCdf(bN, bK, bP)))}
					{@render stat(i18n.t.prob.atLeast, show(1 - binomialCdf(bN, bK - 1, bP)))}
					{@render stat(i18n.t.prob.mean, show(bN * bP))}
					{@render stat(i18n.t.prob.variance, show(bN * bP * (1 - bP)))}
				</div>
			</section>

			<!-- Normal -->
			<section class="card p-4 sm:col-span-2">
				<h3 class="mb-3 text-sm font-semibold">{i18n.t.prob.normal}</h3>
				<div class="grid grid-cols-3 gap-3">
					{@render numInput('norm-x', i18n.t.prob.value, () => normX, (v) => (normX = v))}
					{@render numInput('norm-mu', i18n.t.prob.normMean, () => normMu, (v) => (normMu = v))}
					{@render numInput('norm-sd', i18n.t.prob.normSd, () => normSigma, (v) => (normSigma = v))}
				</div>
				<div class="mt-3 grid grid-cols-3 gap-2">
					{@render stat(i18n.t.prob.pdf, show(normalPdf(nX, nMu, nSig)))}
					{@render stat(i18n.t.prob.cdfLeft, show(normalCdf(nX, nMu, nSig)))}
					{@render stat(i18n.t.prob.zScore, show(zScore(nX, nMu, nSig)))}
				</div>
			</section>
		</div>
	{:else}
		<div class="card p-4 sm:p-6">
			<span class="mb-2 block text-sm font-medium text-muted">{i18n.t.convert.category}</span>
			<div class="mb-5 flex flex-wrap gap-2">
				{#each categories as c (c.id)}
					<button
						type="button"
						class="chip transition-colors hover:text-fg"
						class:key-accent={catId === c.id}
						onclick={() => changeCategory(c.id)}
					>
						{c.name[i18n.locale]}
					</button>
				{/each}
			</div>

			<div class="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
				<div>
					<span class="mb-1 block text-xs font-medium text-muted">{i18n.t.convert.value}</span>
					<input
						bind:value={inputValue}
						inputmode="decimal"
						dir="ltr"
						spellcheck="false"
						autocomplete="off"
						class="field mb-2 text-lg tabular-nums"
						aria-label={i18n.t.convert.value}
					/>
					<select bind:value={fromUnit} class="field" aria-label={i18n.t.common.from}>
						{#each category.units as unit (unit.id)}
							<option value={unit.id}>{unit.name[i18n.locale]} ({unit.symbol})</option>
						{/each}
					</select>
				</div>

				<button
					type="button"
					class="key key-muted mx-auto grid h-11 w-11 place-items-center rounded-xl"
					onclick={swapUnits}
					aria-label={i18n.t.common.swap}
					title={i18n.t.common.swap}
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M7 4L4 7l3 3M4 7h13M17 20l3-3-3-3M20 17H7" />
					</svg>
				</button>

				<div>
					<span class="mb-1 block text-xs font-medium text-muted">{i18n.t.convert.result}</span>
					<div class="field mb-2 text-lg font-semibold tabular-nums" dir="ltr">
						{show(converted)}
						<span class="text-sm font-normal text-muted">{toSymbol}</span>
					</div>
					<select bind:value={toUnit} class="field" aria-label={i18n.t.common.to}>
						{#each category.units as unit (unit.id)}
							<option value={unit.id}>{unit.name[i18n.locale]} ({unit.symbol})</option>
						{/each}
					</select>
				</div>
			</div>
		</div>
	{/if}
</div>
