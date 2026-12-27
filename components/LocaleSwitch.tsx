import { LOCALES } from '@/types';
import Link from 'next/link';

export function LocaleSwitch({ locale }: { locale: LOCALES }) {
	return (
		<div className='header-btns-wrapper'>
			<Link
				href='/ru'
				className={`header-btns hover:text-text uppercase ${locale === 'ru' ? 'bg-control-active text-text font-bold' : 'text-muted'}`}>
				ru
			</Link>
			<Link
				href='/en'
				className={`header-btns hover:text-text uppercase ${locale === 'en' ? 'bg-control-active text-text font-bold' : 'text-muted'}`}>
				en
			</Link>
		</div>
	);
}
