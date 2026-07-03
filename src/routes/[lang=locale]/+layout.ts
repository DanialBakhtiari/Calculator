import { error } from '@sveltejs/kit';
import { isLocale, dirOf, messagesFor } from '$i18n';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	if (!isLocale(params.lang)) {
		throw error(404, 'Unknown language');
	}
	const locale = params.lang;
	return {
		locale,
		dir: dirOf(locale),
		t: messagesFor(locale)
	};
};
