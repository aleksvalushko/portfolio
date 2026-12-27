import { ru } from '@/locales/ru';
import { Hero } from '@/components/Hero';

export function Main({ hero }: { hero: typeof ru.hero }) {
	return (
		<main className='bg-background text-text max-w-page w-full'>
			<Hero hero={hero} />
		</main>
	);
}
