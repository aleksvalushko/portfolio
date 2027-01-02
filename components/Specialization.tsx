import { ru } from '@/locales/ru';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';

export function Specialization({ specialization }: { specialization: typeof ru.specialization }) {
	return (
		<section id='specialization' className='w-full'>
			<div className='page'>
				<div className='section-wrapper'>
					<SectionHeader
						eyebrow={specialization.eyebrow}
						title={specialization.title}
						titleAccent={specialization.titleAccent}
						description={specialization.description}
					/>
					<div className='border-line border-t border-l'>
						{specialization.items.map((item, index) => (
							<article key={`${item.title}_${index}`} className='specialization-card'>
								<div className='text-muted flex flex-row items-center justify-between text-[0.75rem]'>
									<span className='font-mono'>{String(1 + index).padStart(2, '0')}</span>
									<ArrowUpRight className='size-3.5' />
								</div>
								<div className='flex flex-col'>
									<h3 className='text-[1.125rem] font-medium'>{item.title}</h3>
									<p className='text-muted mt-[0.75rem] text-[0.875rem]/[1.7]'>{item.stack}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
