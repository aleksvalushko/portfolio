export type LOCALES = 'ru' | 'en';

export function isLocale(value: string): value is LOCALES {
	return value === 'ru' || value === 'en';
}

export type THEMES = 'dark' | 'light';
