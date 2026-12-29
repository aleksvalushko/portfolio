import { ru } from '@/locales/ru';
import { LOCALES } from '@/types';

export function Nav({ nav, locale }: { nav: typeof ru.nav; locale: LOCALES }) {
	return (
		<section className='tablet:flex text-muted text-header hidden flex-row justify-around'>
			<a href={`/${locale}#specialisation`} className='hover:text-text'>
				{nav.specialisation}
			</a>
			<a href={`/${locale}#experience`} className='hover:text-text'>
				{nav.experience}
			</a>
			<a href={`/${locale}#contacts`} className='hover:text-text'>
				{nav.contacts}
			</a>
		</section>
	);
}
