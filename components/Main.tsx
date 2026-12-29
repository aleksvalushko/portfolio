import { ru } from '@/locales/ru';
import { Hero } from '@/components/Hero';
import { Specialization } from '@/components/Specialization';

export function Main({
	hero,
	specialization,
}: {
	hero: typeof ru.hero;
	specialization: typeof ru.specialization;
}) {
	return (
		<main className='bg-background text-text w-full'>
			<Hero hero={hero} />
			<Specialization specialization={specialization} />
		</main>
	);
}
