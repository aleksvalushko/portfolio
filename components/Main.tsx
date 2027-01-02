import { ru } from '@/locales/ru';
import { Hero } from '@/components/Hero';
import { Specialization } from '@/components/Specialization';
import { Projects } from './Projects';
import { Experience } from '@/components/Experience';

export function Main({
	hero,
	specialization,
	projects,
	experience,
}: {
	hero: typeof ru.hero;
	specialization: typeof ru.specialization;
	projects: typeof ru.projects;
	experience: typeof ru.experience;
}) {
	return (
		<main className='bg-background text-text w-full'>
			<Hero hero={hero} />
			<Specialization specialization={specialization} />
			<Projects projects={projects} />
			<Experience experience={experience} />
		</main>
	);
}
