import { ru } from '@/locales/ru';
import { Nav } from '@/components/Nav';

export function Header({ header }: { header: typeof ru.header }) {
	return (
		<header className='jusity-between border-line flex flex-row items-center border-b'>
			<span className='text-label text-muted font-mono uppercase'>{header.logo}</span>
			<Nav />
			<p className='text-body text-muted'>{header.openToWork}</p>
		</header>
	);
}
