/** Pure, dependency-free combinatorics and distribution helpers. */

export function factorial(n: number): number {
	if (!Number.isInteger(n) || n < 0) return NaN;
	if (n > 170) return Infinity; // beyond Number.MAX_VALUE
	let acc = 1;
	for (let i = 2; i <= n; i++) acc *= i;
	return acc;
}

/** Permutations: n! / (n − r)!, computed without overflowing the factorials. */
export function permutations(n: number, r: number): number {
	if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) return NaN;
	let acc = 1;
	for (let i = 0; i < r; i++) acc *= n - i;
	return acc;
}

/** Combinations: n choose r, using a multiplicative formula for stability. */
export function combinations(n: number, r: number): number {
	if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) return NaN;
	r = Math.min(r, n - r);
	let acc = 1;
	for (let i = 1; i <= r; i++) acc = (acc * (n - r + i)) / i;
	return Math.round(acc);
}

export function binomialPmf(n: number, k: number, p: number): number {
	if (k < 0 || k > n || p < 0 || p > 1) return NaN;
	return combinations(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

export function binomialCdf(n: number, k: number, p: number): number {
	let sum = 0;
	for (let i = 0; i <= k; i++) sum += binomialPmf(n, i, p);
	return Math.min(1, sum);
}

/** Abramowitz & Stegun 7.1.26 approximation of the error function. */
export function erf(x: number): number {
	const sign = Math.sign(x);
	const ax = Math.abs(x);
	const t = 1 / (1 + 0.3275911 * ax);
	const y =
		1 -
		((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
			t *
			Math.exp(-ax * ax);
	return sign * y;
}

export function normalPdf(x: number, mu: number, sigma: number): number {
	if (sigma <= 0) return NaN;
	const z = (x - mu) / sigma;
	return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCdf(x: number, mu: number, sigma: number): number {
	if (sigma <= 0) return NaN;
	return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
}

export function zScore(x: number, mu: number, sigma: number): number {
	if (sigma <= 0) return NaN;
	return (x - mu) / sigma;
}
