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
						src: '/projects/family-finances/analytics.PNG',
						alt: 'Страница аналитики',
						caption: 'Аналитика',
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
	experience: {
		eyebrow: 'Опыт',
		title: 'Опыт',
		titleAccent: 'работы',
		items: [
			{
				period: '2024 - сейчас',
				company: 'ОИПИ НАН Беларуси',
				position: 'Middle Frontend разработчик',
				requirements:
					'Vue 3, Pinia и Quasar 2. Разработка масштабируемых интерфейсов, библиотек UI-компонентов и участие в архитектурных решениях.',
			},
			{
				period: '2023 - 2024',
				company: 'North IT Group',
				position: 'Middle Frontend разработчик',
				requirements:
					'Сложные SPA на React и Vue с TypeScript. Работа с клиентами, code review и тесное взаимодействие с backend, QA и дизайном.',
			},
			{
				period: '2023',
				company: 'Cyber-Mint · part-time',
				position: 'Frontend разработчик',
				requirements:
					'WebSockets, оптимизация Rich Text Editor, рефакторинг Vue/Vuex-модулей и ролевая модель доступа.',
			},
			{
				period: '2021 - 2023',
				company: 'НКА · North IT Group',
				position: 'Frontend разработчик',
				requirements:
					'GIS-интерфейсы на OpenLayers, бизнес-логика и data-heavy UI: таблицы, фильтрация, графики и экспорт документов.',
			},
		],
	},
	footer: {},
};
