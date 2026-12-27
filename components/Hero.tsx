import { ru } from '@/locales/ru';

export function Hero({ hero }: { hero: typeof ru.hero }) {
	return (
		<section className='bg-background text-text pt-[3.875rem]'>
			<p className='text-muted font-mono text-[0.6875rem] tracking-[0.1rem] uppercase'>
				{hero.specialisation}
			</p>
			<h1 className='text-hero'>{hero.name}</h1>
			<p className='text-body text-muted'>{hero.lead}</p>
		</section>
	);
}
