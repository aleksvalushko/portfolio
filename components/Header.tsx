import { ru } from '@/locales/ru';
import { Nav } from '@/components/Nav';
import Link from 'next/link';
import { LOCALES } from '@/types';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

export function Header({
	header,
	nav,
	locale,
}: {
	header: typeof ru.header;
	nav: typeof ru.nav;
	locale: LOCALES;
}) {
	return (
		<header className='border-line nav:grid-cols-3 max-w-page phone:py-5 grid w-full grid-cols-[1fr_auto] items-center border-b py-2'>
			<Link href={`/${locale}`} className='text-logo text-text font-mono font-bold uppercase'>
				{header.logo}
				<span className='text-accent'>.</span>
			</Link>
			<Nav nav={nav} locale={locale} />
			<div className='flex flex-row items-center justify-end gap-3'>
				<p className='available openToWork:flex hidden'>
					<span></span>
					{header.openToWork}
				</p>
				<LocaleSwitch locale={locale} />
				<ThemeToggle />
			</div>
		</header>
	);
}
