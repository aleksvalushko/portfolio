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
		<header className='page'>
			<div className='border-line tablet:grid-cols-3 max-w-page tablet:py-5 grid w-full grid-cols-[1fr_auto] items-center border-b py-2'>
				<Link
					href={`/${locale}`}
					className='leading-1.2 text-text font-mono text-[1.25rem] font-bold tracking-[-0.2rem] uppercase'>
					{header.logo}
					<span className='text-accent'>.</span>
				</Link>
				<Nav nav={nav} locale={locale} />
				<div className='flex flex-row items-center justify-end gap-3'>
					<p className='available desktop:flex hidden'>
						<span></span>
						{header.openToWork}
					</p>
					<LocaleSwitch locale={locale} />
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
