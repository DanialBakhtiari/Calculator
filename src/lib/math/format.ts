import type { Locale } from '$i18n';

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Map ASCII digits in an arbitrary string to Perso-Arabic digits for `fa`. */
export function toLocaleDigits(input: string, locale: Locale): string {
	if (locale !== 'fa') return input;
	return input.replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

/**
 * Locale-aware number formatting with grouping, sensible precision, and a
 * switch to scientific notation for very large or very small magnitudes.
 */
export function formatNumber(value: number, locale: Locale): string {
	if (Number.isNaN(value)) return locale === 'fa' ? 'نامعیّن' : 'NaN';
	if (!Number.isFinite(value)) return (value < 0 ? '−' : '') + '∞';

	const abs = Math.abs(value);
	const scientific = abs !== 0 && (abs >= 1e15 || abs < 1e-9);
	const bcp47 = locale === 'fa' ? 'fa-IR' : 'en-US';

	const formatter = new Intl.NumberFormat(
		bcp47,
		scientific
			? { notation: 'scientific', maximumFractionDigits: 8 }
			: { maximumFractionDigits: 10 }
	);
	return formatter.format(value);
}

/** Format that never groups — used inside editable expressions. */
export function formatPlain(value: number): string {
	if (!Number.isFinite(value)) return String(value);
	return String(Number(value.toPrecision(12)));
}
