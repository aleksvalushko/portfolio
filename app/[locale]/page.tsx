import { ru } from '@/locales/ru';
import { en } from '@/locales/en';
import { Main } from '@/components/Main';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { isLocale } from '@/types';
import { notFound } from 'next/navigation';

const dictionaries = { ru, en };

export default async function Home({ params }: PageProps<'/[locale]'>) {
	const { locale } = await params;

	if (!isLocale(locale)) {
		notFound();
	}

	const t = locale === 'en' ? dictionaries.en : dictionaries.ru;

	return (
		<>
			<Header header={t.header} nav={t.nav} locale={locale} />
			<Main
				hero={t.hero}
				specialization={t.specialization}
				projects={t.projects}
				experience={t.experience}
			/>
			<Footer />
		</>
	);
}
