'use client';

import { useLayoutEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

function applyStoredTheme() {
	const stored = localStorage.getItem('theme');
	const isDark =
		stored === 'dark' ||
		(stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);

	document.documentElement.classList.toggle('dark', isDark);
}

export function ThemeToggle() {
	useLayoutEffect(() => {
		applyStoredTheme();
	}, []);

	function toggleTheme() {
		const root = document.documentElement;
		const nextIsDark = !root.classList.contains('dark');

		root.classList.toggle('dark', nextIsDark);
		localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
	}

	return (
		<button
			type='button'
			onClick={toggleTheme}
			aria-label='Переключить тему'
			className='header-btns-wrapper hover:bg-surface-hover w-10 cursor-pointer'>
			<Sun className='text-accent size-4.5 dark:hidden' />
			<Moon className='text-accent hidden size-4.5 dark:block' />
		</button>
	);
}
