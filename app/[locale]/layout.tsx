import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin', 'cyrillic'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
	title: 'Портфолио',
	description: 'Портфолио Frontend разработчика',
};

export function generateStaticParams() {
	return [{ locale: 'ru' }, { locale: 'en' }];
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
	const { locale } = await params;

	if (locale !== 'ru' && locale !== 'en') {
		notFound();
	}

	return (
		<html
			lang={locale}
			className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
			<body className='bg-bg flex min-h-full flex-col px-4.5'>{children}</body>
		</html>
	);
}
