import type { Metadata } from 'next';
import { Geist, Geist_Mono, Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isLocale } from '@/types';
import { InlineScript } from '@/helpers';
import { EN, RU } from '@/constants';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin', 'cyrillic'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin', 'cyrillic'],
});

const manrope = Manrope({
	variable: '--font-manrope',
	subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
	title: 'Портфолио',
	description: 'Портфолио Frontend разработчика',
};

export function generateStaticParams() {
	return [{ locale: RU }, { locale: EN }];
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
	const { locale } = await params;

	if (!isLocale(locale)) {
		notFound();
	}

	return (
		<html
			lang={locale}
			suppressHydrationWarning
			className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}>
			<head>
				<InlineScript
					html={`(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`}
				/>
			</head>
			<body className='bg-background flex min-h-full flex-col items-center'>{children}</body>
		</html>
	);
}
