import { ru } from '@/locales/ru';

export const en: typeof ru = {
	header: {
		logo: 'AV',
		openToWork: 'Open to opportunities',
	},
	nav: {
		specialization: 'Specialization',
		experience: 'Experience',
		contacts: 'Contacts',
	},
	hero: {
		specialization: 'Frontend engineer',
		location: 'Minsk · Belarus',
		name: 'Aleksey',
		lastName: 'Valushko',
		lead: 'I build web interfaces, from frontend architecture and reusable components to API integration.',
		leadAccent: 'I have over five years of experience with Vue, React, and TypeScript.',
		discuss: 'Discuss a project',
		download: 'Download CV',
	},
	specialization: {
		eyebrow: 'Specialization',
		title: 'Frontend for complex',
		titleAccent: 'web applications',
		description:
			'I build single-page applications, design reusable components, integrate APIs, and make legacy code easier to maintain.',
		items: [
			{
				title: 'Frontend',
				stack: 'Vue 2/3 · React · TypeScript · JavaScript',
			},
			{
				title: 'State & UI',
				stack: 'Pinia · Vuex · Redux · Zustand · Quasar · Tailwind',
			},
			{
				title: 'Architecture',
				stack: 'REST API · WebSockets · RBAC · UI libraries · Legacy refactoring',
			},
			{
				title: 'Tools',
				stack: 'OpenLayers · GIS · Keycloak · Rich Text Editors · Data visualization',
			},
		],
	},
	projects: {
		eyebrow: 'Projects',
		title: 'Selected',
		titleAccent: 'projects',
		description: 'Two personal projects: a mobile app and a PWA for family budget.',
		items: [
			{
				eyebrow: 'Web app · PWA',
				title: 'Family Finances',
				description:
					'A shared budget for families or couples, with income, expenses, category limits, and spending analytics in one app.',
				descriptionMuted:
					'Transactions appear instantly thanks to optimistic updates and sync across family members in real time.',
				stack: [
					'Next.js',
					'React',
					'TypeScript',
					'Supabase',
					'Tailwind CSS',
					'Serwist',
					'Recharts',
				],
				links: [
					{
						name: 'GitHub',
						link: 'https://github.com/aleksvalushko/family-finances',
					},
				],
				images: [
					{
						src: '/projects/family-finances/dashboard.PNG',
						alt: 'Family Finances main page',
						caption: 'Main page',
					},
					{
						src: '/projects/family-finances/analytics.PNG',
						alt: 'Analytics page',
						caption: 'Analytics page',
					},
				],
			},
			{
				eyebrow: 'Mobile app',
				title: 'App for Moms',
				description:
					'A family organizer that brings a shared calendar, notes, weekly schedules, and grades into one account.',
				descriptionMuted:
					'Each family member has their own categories and records, with push notifications for calendar events.',
				stack: [
					'React Native',
					'Expo',
					'Expo Router',
					'TypeScript',
					'Redux Toolkit',
					'NativeWind',
					'Express',
					'Prisma',
					'PostgreSQL',
				],
				links: [
					{
						name: 'GitHub',
						link: 'https://github.com/aleksvalushko/app-for-moms',
					},
				],
				images: [
					{
						src: '/projects/app-for-moms/family-members.PNG',
						alt: 'The main page with family members',
						caption: 'Family members',
					},
					{
						src: '/projects/app-for-moms/settings.PNG',
						alt: 'Settings page',
						caption: 'Settings',
					},
				],
			},
		],
	},
	experience: {
		eyebrow: 'Experience',
		title: 'Work',
		titleAccent: 'experience',
		items: [
			{
				period: '2024 - Present',
				company: 'UIIP, National Academy of Sciences of Belarus',
				position: 'Mid-level Frontend Developer',
				requirements:
					'Develop scalable interfaces and UI component libraries with Vue 3, Pinia, and Quasar 2, and contribute to architectural decisions.',
			},
			{
				period: '2023 - 2024',
				company: 'North IT Group',
				position: 'Mid-level Frontend Developer',
				requirements:
					'Built complex SPAs with React, Vue, and TypeScript. Worked with clients, reviewed code, and collaborated with backend, QA, and design teams.',
			},
			{
				period: '2023',
				company: 'Cyber-Mint · part-time',
				position: 'Frontend Developer',
				requirements:
					'Integrated WebSockets, optimized a rich-text editor, refactored Vue/Vuex modules, and implemented role-based access.',
			},
			{
				period: '2021 - 2023',
				company: 'National Cadastral Agency · North IT Group',
				position: 'Frontend Developer',
				requirements:
					'Built GIS interfaces with OpenLayers and worked on business logic, data tables, filters, charts, and document exports.',
			},
		],
	},
	footer: {},
};
