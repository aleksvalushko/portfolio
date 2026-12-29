import { LOCALES } from '@/types';
import Link from 'next/link';
import { EN, RU } from '@/constants';

export function LocaleSwitch({ locale }: { locale: LOCALES }) {
	return (
		<div className='header-btns-wrapper'>
			<Link
				href={`/${RU}`}
				className={`header-btns hover:text-text uppercase ${locale === RU ? 'bg-control-active text-text font-bold' : 'text-muted'}`}>
				ru
			</Link>
			<Link
				href={`/${EN}`}
				className={`header-btns hover:text-text uppercase ${locale === EN ? 'bg-control-active text-text font-bold' : 'text-muted'}`}>
				en
			</Link>
		</div>
	);
}
