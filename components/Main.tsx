import { ru } from '@/locales/ru';
import { Hero } from '@/components/Hero';
import { Specialization } from '@/components/Specialization';
import { Projects } from './Projects';

export function Main({
	hero,
	specialization,
	projects,
}: {
	hero: typeof ru.hero;
	specialization: typeof ru.specialization;
	projects: typeof ru.projects;
}) {
	return (
		<main className='bg-background text-text w-full'>
			<Hero hero={hero} />
			<Specialization specialization={specialization} />
			<Projects projects={projects} />
		</main>
	);
}
