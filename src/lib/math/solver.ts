/**
 * Symbolic algebra & calculus engine. nerdamer (with its Algebra / Calculus /
 * Solve add-ons, bundled in `all.min.js`) is loaded lazily so it only ships to
 * visitors who open the Solver route.
 */

export type SolverOp = 'solve' | 'derivative' | 'integral' | 'simplify' | 'expand' | 'factor';

export interface SolverItem {
	value: string;
	approx?: string;
}

export interface SolverResult {
	kind: 'solutions' | 'result';
	items: SolverItem[];
}

type Nerdamer = typeof import('nerdamer/all.min.js').default;

let enginePromise: Promise<Nerdamer> | null = null;

function load(): Promise<Nerdamer> {
	if (!enginePromise) {
		enginePromise = import('nerdamer/all.min.js').then((m) => m.default);
	}
	return enginePromise;
}

/** Normalize keypad symbols and insert obvious implicit multiplications. */
function normalize(expr: string): string {
	return expr
		.replace(/×/g, '*')
		.replace(/÷/g, '/')
		.replace(/−/g, '-')
		.replace(/π/g, 'pi')
		.replace(/\s+/g, '')
		.replace(/(\d)([a-zA-Z(])/g, '$1*$2')
		.replace(/(\))([a-zA-Z0-9(])/g, '$1*$2');
}

function decimalOf(engine: Nerdamer, exact: string): string | undefined {
	try {
		const approx = engine(exact).evaluate().text('decimals');
		return approx && approx !== exact ? approx : undefined;
	} catch {
		return undefined;
	}
}

export async function runSolver(
	op: SolverOp,
	rawExpr: string,
	variable = 'x'
): Promise<SolverResult> {
	const engine = await load();
	const expr = normalize(rawExpr);
	if (!expr) throw new Error('empty');

	if (op === 'solve') {
		const equation = expr.includes('=') ? expr : `${expr}=0`;
		const raw = engine.solveEquations(equation, variable);
		const list = (Array.isArray(raw) ? raw : [raw]).map((s) => String(s));
		const items = list
			.filter((v) => v.length > 0)
			.map((value) => ({ value: `${variable} = ${value}`, approx: decimalOf(engine, value) }));
		if (items.length === 0) throw new Error('nosolutions');
		return { kind: 'solutions', items };
	}

	const calls: Record<Exclude<SolverOp, 'solve'>, string> = {
		derivative: `diff(${expr},${variable})`,
		integral: `integrate(${expr},${variable})`,
		simplify: `simplify(${expr})`,
		expand: `expand(${expr})`,
		factor: `factor(${expr})`
	};

	const output = engine(calls[op]).toString();
	const value = op === 'integral' ? `${output} + C` : output;
	return { kind: 'result', items: [{ value }] };
}

/** Warm the engine when the Solver route mounts. */
export function preload(): void {
	void load();
}
