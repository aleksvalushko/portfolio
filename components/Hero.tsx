import { ru } from '@/locales/ru';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';

export function Hero({ hero }: { hero: typeof ru.hero }) {
	return (
		<section className='hero w-full'>
			<div className='page'>
				<div className='text-text border-line border-b py-15.5'>
					<div className='text-muted flex flex-row justify-between font-mono text-[0.6875rem] tracking-[0.1rem] uppercase'>
						<p>{hero.specialization}</p>
						<p className='tablet:block hidden'>{hero.location}</p>
					</div>
					<h1 className='text-hero tablet:mt-15.5 mt-12 max-w-[59.375rem] font-medium'>
						<span className='block'>{hero.name}</span>
						<span className='hero-last-name tablet:pl-12 block'>{hero.lastName}</span>
					</h1>
					<div className='flex w-full flex-col gap-[1rem]'>
						<p className='text-body text-muted text-4 mt-14.5'>
							{hero.lead} <strong className='text-text'>{hero.leadAccent}</strong>
						</p>
						<div className='flex flex-col gap-[0.55rem]'>
							<button className='actions-button bg-accent hover:bg-accent-hover text-on-accent border-transparent'>
								{hero.discuss}
								<ArrowUpRight className='size-4' />
							</button>
							<button className='actions-button border-line text-text hover:bg-surface-hover hover:border-outline-ink'>
								<ArrowDownToLine className='size-4' />
								{hero.download}
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
