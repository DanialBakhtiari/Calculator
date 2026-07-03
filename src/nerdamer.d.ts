declare module 'nerdamer/all.min.js' {
	const nerdamer: {
		(expr: string): { toString(): string; evaluate(): { text(mode?: string): string } };
		solveEquations(equations: string | string[], variable?: string): unknown;
	};
	export default nerdamer;
}
