'use client';

export function ThemeToggle() {
	function toggleTheme() {
		const root = document.documentElement;
		const nextIsDark = !root.classList.contains('dark');

		root.classList.toggle('dark', nextIsDark);
		localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
	}

	return (
		<button type='button' onClick={toggleTheme} aria-label='Переключить тему'>
			Тема
		</button>
	);
}
