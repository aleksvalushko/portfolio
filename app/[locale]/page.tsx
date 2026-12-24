import { ru } from '@/locales/ru';
import { en } from '@/locales/en';
import { Main } from '@/components/Main';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const dictionaries = { ru, en };

export default async function Home({ params }: PageProps<'/[locale]'>) {
	const { locale } = await params;

	const t = locale === 'en' ? dictionaries.en : dictionaries.ru;

	return (
		<>
			<Header header={t.header} />
			<Main hero={t.hero} />
			<Footer />
		</>
	);
}
