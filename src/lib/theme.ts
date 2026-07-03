import { writable } from 'svelte/store';

export type Theme = 'dark' | 'light';

/**
 * Theme store backed by the `light` class on <html> and `localStorage`. The
 * initial class is set by an inline script in `app.html` to avoid a flash, so
 * `init()` only mirrors that decision back into the store on mount.
 */
function createTheme() {
	const { subscribe, set } = writable<Theme>('dark');

	function apply(value: Theme) {
		if (typeof document !== 'undefined') {
			document.documentElement.classList.toggle('light', value === 'light');
			try {
				localStorage.setItem('theme', value);
			} catch {
				/* storage unavailable */
			}
		}
		set(value);
	}

	function current(): Theme {
		return typeof document !== 'undefined' &&
			document.documentElement.classList.contains('light')
			? 'light'
			: 'dark';
	}

	return {
		subscribe,
		set: apply,
		toggle: () => apply(current() === 'light' ? 'dark' : 'light'),
		init: () => set(current())
	};
}

export const theme = createTheme();
