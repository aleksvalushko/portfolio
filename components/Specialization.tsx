import { ru } from '@/locales/ru';

export function Specialization({ specialization }: { specialization: typeof ru.specialization }) {
	return (
		<section className='hero w-full'>
			<div className='page'>
				<div className='text-text border-line border-b py-22'>
					<p className='eyebrow'>{specialization.eyebrow}</p>
				</div>
			</div>
		</section>
	);
}
