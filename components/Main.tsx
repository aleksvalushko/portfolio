import { ru } from '@/locales/ru';
import { Hero } from '@/components/Hero';

export function Main({ hero }: { hero: typeof ru.hero }) {
	return (
		<main className='bg-bg text-text'>
			<Hero hero={hero} />
		</main>
	);
}
