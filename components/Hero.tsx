import { ru } from '@/locales/ru';

export function Hero({ hero }: { hero: typeof ru.hero }) {
	return (
		<section className='bg-background text-text'>
			<p className='text-logo text-muted font-mono uppercase'>{hero.specialisation}</p>
			<h1 className='text-hero'>{hero.name}</h1>
			<p className='text-body text-muted'>{hero.lead}</p>
		</section>
	);
}
