/**
 * Scientific expression engine. math.js is loaded lazily and cached so the
 * initial route ships almost no math code; the first evaluation resolves the
 * dynamic import, everything after it is effectively synchronous.
 */
import type { MathJsInstance } from 'mathjs';

export type AngleMode = 'deg' | 'rad' | 'grad';

export interface EvalResult {
	value: number | null;
	display: string;
	isComplex: boolean;
}

let instance: Promise<MathJsInstance> | null = null;

function load(): Promise<MathJsInstance> {
	if (!instance) {
		instance = import('mathjs').then(({ create, all }) => create(all, { number: 'number' }));
	}
	return instance;
}

/** Normalize unicode operators/symbols that the on-screen keypad produces. */
function normalize(expr: string): string {
	return expr
		.replace(/×/g, '*')
		.replace(/÷/g, '/')
		.replace(/−/g, '-')
		.replace(/π/g, 'pi')
		.replace(/√/g, 'sqrt')
		.replace(/∛/g, 'cbrt')
		.replace(/[’‘]/g, '')
		.trim();
}

function angleScope(mode: AngleMode): Record<string, (x: number) => number> {
	if (mode === 'rad') return {};
	const factor = mode === 'deg' ? Math.PI / 180 : Math.PI / 200;
	const inv = 1 / factor;
	return {
		sin: (x) => Math.sin(x * factor),
		cos: (x) => Math.cos(x * factor),
		tan: (x) => Math.tan(x * factor),
		asin: (x) => Math.asin(x) * inv,
		acos: (x) => Math.acos(x) * inv,
		atan: (x) => Math.atan(x) * inv
	};
}

/**
 * Evaluate an expression. Resolves with a formatted display string plus a raw
 * numeric value (null when the result is complex or non-numeric so the caller
 * can decide whether it is chainable). Rejects with a readable message on a
 * parse/eval error.
 */
export async function evaluate(
	expr: string,
	mode: AngleMode,
	scope: Record<string, number> = {}
): Promise<EvalResult> {
	const math = await load();
	const cleaned = normalize(expr);
	if (!cleaned) return { value: null, display: '', isComplex: false };

	const result = math.evaluate(cleaned, {
		phi: (1 + Math.sqrt(5)) / 2,
		...scope,
		...angleScope(mode)
	});

	if (typeof result === 'number') {
		return { value: result, display: '', isComplex: false };
	}

	// Complex numbers surface as objects with re/im; collapse near-real results.
	if (result && typeof result === 'object' && 're' in result && 'im' in result) {
		const { re, im } = result as { re: number; im: number };
		if (Math.abs(im) < 1e-12) return { value: re, display: '', isComplex: false };
		return { value: null, display: math.format(result, { precision: 10 }), isComplex: true };
	}

	if (typeof result === 'boolean') {
		return { value: null, display: String(result), isComplex: false };
	}

	// Units, matrices, etc.: show math.js' own string form.
	return { value: null, display: math.format(result, { precision: 10 }), isComplex: false };
}

/** Warm the engine ahead of first use (e.g. on calculator mount). */
export function preload(): void {
	void load();
}
