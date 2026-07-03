import { getContext, setContext } from 'svelte';
import { messages, type Messages } from './messages';

export const LOCALES = ['en', 'fa'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

const RTL = new Set<Locale>(['fa']);

export const localeNames: Record<Locale, string> = {
	en: 'English',
	fa: 'فارسی'
};

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): 'rtl' | 'ltr' {
	return RTL.has(locale) ? 'rtl' : 'ltr';
}

export function messagesFor(locale: Locale): Messages {
	return messages[locale];
}

export interface I18n {
	locale: Locale;
	dir: 'rtl' | 'ltr';
	t: Messages;
}

const I18N_KEY = Symbol('i18n');

export function setI18n(value: I18n): void {
	setContext(I18N_KEY, value);
}

export function useI18n(): I18n {
	const ctx = getContext<I18n>(I18N_KEY);
	if (!ctx) throw new Error('useI18n() must be called inside the locale layout.');
	return ctx;
}

export { messages, type Messages };
