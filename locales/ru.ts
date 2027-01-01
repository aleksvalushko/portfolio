export const ru = {
	header: {
		logo: 'AV',
		openToWork: 'Открыт к предложениям',
	},
	nav: {
		specialization: 'Специализация',
		experience: 'Опыт',
		contacts: 'Контакты',
	},
	hero: {
		specialization: 'Frontend-разработчик',
		location: 'Минск · Беларусь',
		name: 'Алексей',
		lastName: 'Валушко',
		lead: 'Разрабатываю интерфейсы для веб-сервисов: от архитектуры и компонентов до интеграции с API.',
		leadAccent: 'Более 5 лет работаю с Vue, React и TypeScript.',
		discuss: 'Обсудить проект',
		download: 'Скачать CV',
	},
	specialization: {
		eyebrow: 'Специализация',
		title: 'Frontend для сложных',
		titleAccent: 'веб-систем',
		description:
			'Разрабатываю SPA, проектирую переиспользуемые компоненты, подключаю API и привожу legacy-код к понятной структуре.',
		items: [
			{
				title: 'Фронтенд',
				stack: 'Vue 2/3 · React · TypeScript · JavaScript',
			},
			{
				title: 'Состояние и UI',
				stack: 'Pinia · Vuex · Redux · Zustand · Quasar · Tailwind',
			},
			{
				title: 'Архитектура',
				stack: 'REST API · WebSockets · RBAC · UI-библиотеки · Рефакторинг',
			},
			{
				title: 'Инструменты',
				stack: 'OpenLayers · ГИС · Keycloak · Текстовые редакторы · Визуализация данных',
			},
		],
	},
	projects: {
		eyebrow: 'Проекты',
		title: 'Избранные',
		titleAccent: 'проекты',
		description: 'Два личных проекта: мобильное приложение и PWA для семейного бюджета.',
		items: [
			{
				eyebrow: 'Веб-приложение · PWA',
				title: 'Family Finances',
				description:
					'Общий бюджет для семьи или пары: доходы, расходы, лимиты по категориям и аналитика в одном приложении.',
				descriptionMuted:
					'Операции появляются в интерфейсе сразу и синхронизируются у всех участников в реальном времени.',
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
						alt: 'Главный экран Family Finances',
						caption: 'Главная',
					},
					{
						src: '/projects/family-finances/profile.PNG',
						alt: 'Страница профиля',
						caption: 'Профиль',
					},
				],
			},
			{
				eyebrow: 'Мобильное приложение',
				title: 'App for Moms',
				description:
					'Семейный органайзер: общий календарь, заметки, недельное расписание и оценки по предметам — в одном аккаунте.',
				descriptionMuted:
					'У каждого члена семьи свои категории и записи, а о событиях напоминают push-уведомления.',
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
						alt: 'Начальная страница с членами семьи',
						caption: 'Члены семьи',
					},
					{
						src: '/projects/app-for-moms/settings.PNG',
						alt: 'Страница настроек',
						caption: 'Настройки',
					},
				],
			},
		],
	},
	footer: {},
};
