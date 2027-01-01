import { ru } from '@/locales/ru';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export function Projects({ projects }: { projects: typeof ru.projects }) {
	return (
		<section id='projects' className='w-full'>
			<div className='page'>
				<div className='section-wrapper'>
					<div>
						<p className='eyebrow'>{projects.eyebrow}</p>
						<h2 className='mt-section-title text-specialization'>
							{projects.title}
							<br />
							<span className='text-accent'>{projects.titleAccent}</span>
						</h2>
						<p className='text-muted mt-section-description text-description'>
							{projects.description}
						</p>
					</div>
					<div className='tablet:grid-cols-2 desktop:gap-7 grid items-stretch gap-5'>
						{projects.items.map((item, index) => (
							<article
								key={`${item.title}_${index}`}
								className='projects-card h-full overflow-hidden'>
								<div className='projects-wrapper border-line z-10 grid grid-cols-2 gap-4 border-b px-5 pt-6 pb-5'>
									{item.images.map((image, imageIndex) => (
										<figure
											key={`${image.src}_${imageIndex}`}
											className='flex flex-col items-center gap-3'>
											<div className='project-image'>
												<Image
													src={image.src}
													alt={image.alt}
													fill
													loading='eager'
													sizes='(max-width: 768px) 42vw, 18vw'
													className='object-cover object-top'
												/>
											</div>
											<figcaption className='text-muted text-center text-[0.8125rem]'>
												{image.caption}
											</figcaption>
										</figure>
									))}
								</div>
								<div className='flex flex-1 flex-col gap-3 p-5'>
									<div className='text-muted text-header flex items-center justify-between font-mono'>
										<span>{item.eyebrow}</span>
										<span className='text-accent'>{String(index + 1).padStart(2, '0')}</span>
									</div>
									<h3 className='text-[1.875rem] font-semibold tracking-[-0.025em]'>
										{item.title}
									</h3>
									<p className='text-text text-4 font-sans tracking-[1.625]'>{item.description}</p>
									<p className='text-muted text-header font-sans tracking-[1.625]'>
										{item.descriptionMuted}
									</p>
									<ul className='mt-5 flex flex-wrap gap-2'>
										{item.stack.map((tech, techIndex) => (
											<li
												key={`${tech}_${techIndex}`}
												className='text-muted text-header border-line rounded-[0.375rem] border px-2.5 py-1'>
												{tech}
											</li>
										))}
									</ul>
									<ul className='border-line mt-auto flex flex-wrap gap-2 border-t pt-3'>
										{item.links.map((link, linkIndex) => (
											<li key={`${link.name}_${linkIndex}`}>
												<a
													href={link.link}
													target='_blank'
													rel='noopener noreferrer'
													className='text-text text-header hover:text-accent flex items-center gap-1.5 font-semibold'>
													{link.name}
													<ArrowUpRight className='size-4' />
												</a>
											</li>
										))}
									</ul>
								</div>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
