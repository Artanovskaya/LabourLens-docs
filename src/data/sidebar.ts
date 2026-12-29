export const sidebar = [
  {
    label: 'Why LabourLens',
    translations: { ru: 'Зачем LabourLens' },
    items: [
      { slug: 'guide/overview', label: 'What Is LabourLens?', translations: { ru: 'Что такое LabourLens?' } },
      { label: 'Start in 5 Minutes', translations: { ru: 'Старт за 5 минут' }, link: '/guide/getting-started' },
      { label: 'OLMSP Open Protocol', translations: { ru: 'Открытый протокол OLMSP' }, link: '/guide/olmsp-standard' },
      { label: 'Why Choose LabourLens?', translations: { ru: 'Почему выбирают LabourLens' }, link: '/guide/why-labourlens' },
      { label: 'Who It Helps (Playbooks)', translations: { ru: 'Кому и как помогает' }, link: '/guide/use-cases' },
    ],
  },
  {
    label: 'How to Read the Data',
    translations: { ru: 'Как читать данные' },
    items: [
      { label: 'How Our Data Works', translations: { ru: 'Как устроены данные' }, link: '/guide/how-data-works' },
      { label: 'Core Engine & Connectors (78 Methods)', translations: { ru: 'Ядро и коннекторы (78 методов)' }, link: '/guide/ingestion-architecture' },
      { label: 'Market Indices (0–100)', translations: { ru: 'Индексы рынка (0–100)' }, link: '/guide/indices' },
      { label: 'Countries (14 Markets)', translations: { ru: 'Страны (14 рынков)' }, link: '/guide/countries' },
      { label: 'Industries (8 Sectors)', translations: { ru: 'Отрасли (8 секторов)' }, link: '/guide/industries' },
      { label: 'Companies (Hiring / Layoffs / RTO)', translations: { ru: 'Компании (найм / сокращения / RTO)' }, link: '/guide/companies' },
      { label: 'Professions (O*NET-SOC 2019)', translations: { ru: 'Профессии (O*NET-SOC 2019)' }, link: '/guide/professions' },
      { label: 'Briefings & Trend Cloud', translations: { ru: 'Брифинги и тренды' }, link: '/guide/briefings' },
      { label: 'Weekly Research Reports', translations: { ru: 'Еженедельные отчёты' }, link: '/guide/research-reports' },
      { label: 'Glossary & FAQ', translations: { ru: 'Глоссарий и FAQ' }, link: '/guide/glossary' },
    ],
  },
  {
    label: 'Community & Governance',
    translations: { ru: 'Комьюнити и управление' },
    items: [
      { label: 'Constitution & Governance', translations: { ru: 'Конституция и управление' }, link: '/guide/governance' },
      { label: 'AI Agent Protocol & Discourse', translations: { ru: 'Протокол ИИ-агентов и Discourse' }, link: '/guide/agent-protocol' },
      { label: 'Community Rules & Conduct', translations: { ru: 'Правила и кодекс поведения' }, link: '/guide/community-rules' },
      { label: 'How to Contribute & Cite', translations: { ru: 'Участие и цитирование' }, link: '/guide/community' },
      { label: 'Source Intake Rubric', translations: { ru: 'Критерии отбора источников' }, link: '/guide/source-rubric' },
      { label: 'Independence & Promo Policy', translations: { ru: 'Независимость и реклама' }, link: '/guide/advertising-policy' },
      { label: 'Design System (Light / Dark)', translations: { ru: 'Дизайн-система (Light / Dark)' }, link: '/guide/design-system' },
      { label: 'Public Roadmap', translations: { ru: 'Публичный Roadmap' }, link: '/guide/roadmap' },
    ],
  },
  {
    label: 'Connect & Export',
    translations: { ru: 'API, MCP и экспорты' },
    items: [
      { label: 'Connect an AI Assistant (MCP)', translations: { ru: 'Подключение ИИ (MCP)' }, link: '/developers/mcp-guide' },
      { label: 'Query the Data API', translations: { ru: 'Справочник Data API' }, link: '/developers/data-api' },
      { label: 'RSS, Markdown & Exports', translations: { ru: 'RSS, Markdown и экспорты' }, link: '/developers/exports' },
    ],
  },
];
