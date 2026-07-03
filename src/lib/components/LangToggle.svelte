<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { base } from '$app/paths';
	import { LOCALES, localeNames, useI18n, type Locale } from '$i18n';

	const i18n = useI18n();

	const other = $derived(LOCALES.find((l) => l !== i18n.locale) ?? 'en');

	function switchTo(locale: Locale) {
		const parts = page.url.pathname.slice(base.length).split('/');
		parts[1] = locale;
		try {
			localStorage.setItem('locale', locale);
		} catch {
			/* storage unavailable */
		}
		void goto(base + parts.join('/'));
	}
</script>

<button
	type="button"
	class="key key-muted grid h-10 place-items-center rounded-xl px-3 text-sm font-medium"
	onclick={() => switchTo(other)}
	aria-label={i18n.t.a11y.toggleLang}
	title={i18n.t.a11y.toggleLang}
	lang={other}
>
	{localeNames[other]}
</button>
