import { EN, RU } from '@/constants';

export type LOCALES = typeof RU | typeof EN;

export function isLocale(value: string): value is LOCALES {
	return value === RU || value === EN;
}

export type THEMES = 'dark' | 'light';
