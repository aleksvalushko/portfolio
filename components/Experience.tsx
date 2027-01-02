import { ru } from '@/locales/ru';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';

export function Experience({ experience }: { experience: typeof ru.experience }) {
	return (
		<section id='experience' className='w-full'>
			<div className='page'>
				<div className='section-wrapper'>
					<SectionHeader
						eyebrow={experience.eyebrow}
						title={experience.title}
						titleAccent={experience.titleAccent}
					/>
					<div className='border-line border-t'>
						{experience.items.map((item, index) => (
							<article key={`${item.company}_${index}`} className='experience-card'>
								<div className='text-muted text-header flex flex-row items-center gap-2 font-mono'>
									{index === 0 ? <span className='dot'></span> : ''}
									{item.period}
								</div>
								<div className='text-header row-2 block'>
									<h3 className='text-text font-semibold'>{item.company}</h3>
									<p className='text-muted leading-[1.65]'>{item.position}</p>
								</div>
								<p className='text-muted text-header col-span-full pr-[2.1875rem] leading-[1.65]'>
									{item.requirements}
								</p>
								<span className='text-outline-ink col-2 row-1'>
									<ArrowUpRight className='size-3.5' />
								</span>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
