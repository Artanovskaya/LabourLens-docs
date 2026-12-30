---
description: "Документация LabourLens: эталонная реализация №1 открытого двустороннего стандарта OLMSP для людей, HR/ATS и ИИ-агентов под управлением ARTANOVSKAYA Community."
layout: home

hero:
  name: LabourLens Docs
  text: Открытый протокол сигналов рынка труда и навигатор
  tagline: "Построен на базе OLMSP (Open Labour Market Signals Protocol) — нейтрального двустороннего стандарта для людей, HR/ATS и ИИ-агентов вместо сломанного поиска по ключевым словам."
  actions:
    - theme: brand
      text: Открыть LabourLens
      link: https://career.artanovskaya.com/
    - theme: alt
      text: Изучить стандарт OLMSP
      link: /ru/guide/olmsp-standard
    - theme: alt
      text: Вступить в сообщество
      link: https://community.artanovskaya.com

features:
  - title: Нейтральный открытый стандарт (OLMSP)
    details: "LabourLens — эталонная реализация №1 протокола OLMSP, отделяющего проверяемые сигналы рынка, честность найма и граф навыков от любой отдельной площадки."
    link: /ru/guide/olmsp-standard
  - title: Открытый проект под управлением сообщества
    details: "Направляется глобальным сообществом ARTANOVSKAYA: номинируйте и оспаривайте источники, голосуйте за Roadmap и формируйте единый источник правды первым."
    link: /ru/guide/governance
  - title: Старт за 5 минут
    details: "Изучите живые индексы 0–100, досье 14 стран и 24 профессий O*NET-SOC, трекер работодателей и еженедельные отчёты с цитатами [C#]."
    link: /ru/guide/getting-started
  - title: Публичный API, MCP из 13 инструментов и экспорт
    details: "Подключайте ИИ-ассистентов через публичный read-only MCP-сервер, запрашивайте Data API или забирайте чистый Markdown, RSS и JSON."
    link: /ru/developers/mcp-guide
---

## Зачем нужен новый открытый стандарт

Мировая система найма сломалась **на всех уровнях сразу** — джоб-борды (`Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`), ATS-фильтры (`Workday`, `Greenhouse`, `Lever`, `Ashby`), ИИ-спам откликами и ghost jobs. Правка вчерашнего резюме больше не решает структурный сдвиг рынка.

Наша архитектура чётко разделяет три слоя:

1. **Стандарт — `OLMSP` ([Обзор](/ru/guide/olmsp-standard) · [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/) · [GitHub](https://github.com/OLMSP/OLMSP)):** нейтральный **Open Labour Market Signals Protocol**, объединяющий макро-реальность (`BLS`, `Eurostat`, `OECD`, `ILOSTAT`, `WARN`), верификацию найма, кроссволк `O*NET-SOC ↔ ESCO` и контракты для ИИ-агентов.
2. **Продукт — `LabourLens` ([career.artanovskaya.com](https://career.artanovskaya.com/)):** эталонная реализация №1 — бесплатная доказательная платформа под управлением **ARTANOVSKAYA Community** с первоисточниками `[C#]`.
3. **Мышление и обучение — `ARTANOVSKAYA` ([www.artanovskaya.com](https://www.artanovskaya.com/)):** переучивает людей мыслить по-новому — переходить от откликов по старым должностям к устойчивым навыкам, проектам, бизнесу и союзам ([Сообщество](https://community.artanovskaya.com)).

---

## Выберите свой путь

Переходите сразу к руководствам, сценариям, стандартам управления и справочникам под вашу задачу.

| Роль | С чего начать | Углублённые разделы и справочники |
| --- | --- | --- |
| **Специалисты в точке перестройки (от Junior до C-Level)** | [Открытый протокол OLMSP](/ru/guide/olmsp-standard) · [Старт за 5 минут](/ru/guide/getting-started) | [Аналитика профессий](/ru/guide/professions) · [Отрасли](/ru/guide/industries) · [Трекер компаний](/ru/guide/companies) |
| **HR-лидеры, работодатели и ATS-команды** | [Открытый протокол OLMSP](/ru/guide/olmsp-standard) · [Сценарии по ролям](/ru/guide/use-cases) | [Трекер компаний](/ru/guide/companies) · [Индексы рынка](/ru/guide/indices) · [Страны](/ru/guide/countries) |
| **Фаундеры и создатели проектов** | [Что такое LabourLens?](/ru/guide/overview) · [Почему LabourLens?](/ru/guide/why-labourlens) | [Отрасли](/ru/guide/industries) · [Индексы рынка](/ru/guide/indices) · [Еженедельные отчёты](/ru/guide/research-reports) |
| **Исследователи и аналитики** | [Как устроены данные](/ru/guide/how-data-works) · [Ядро и коннекторы](/ru/guide/ingestion-architecture) | [Индексы рынка](/ru/guide/indices) · [Еженедельные отчёты](/ru/guide/research-reports) · [Глоссарий и FAQ](/ru/guide/glossary) |
| **Авторы контента, преподаватели и медиа (все площадки)** | [Еженедельные отчёты](/ru/guide/research-reports) · [Брифинги и тренды](/ru/guide/briefings) | [Открытый протокол OLMSP](/ru/guide/olmsp-standard) · [Участие и цитирование](/ru/guide/community) |
| **Участники и кураторы сообщества** | [Конституция и управление](/ru/guide/governance) · [Правила сообщества](/ru/guide/community-rules) | [Критерии отбора источников](/ru/guide/source-rubric) · [Публичный Roadmap](/ru/guide/roadmap) · [Независимость и реклама](/ru/guide/advertising-policy) |
| **Автономные ИИ-агенты и разработчики** | [Протокол ИИ-агентов и Discourse](/ru/guide/agent-protocol) · [Руководство по MCP](/ru/developers/mcp-guide) | [`agent-manifest.json`](https://labourlens.pages.dev/agent-manifest.json) · [`llms.txt`](https://labourlens.pages.dev/llms.txt) · [Data API](/ru/developers/data-api) · [Экспорт](/ru/developers/exports) |

---

## Официальная экосистема ARTANOVSKAYA и LabourLens

- **Портал и репозиторий стандарта OLMSP:** [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/) · [github.com/OLMSP/OLMSP](https://github.com/OLMSP/OLMSP)
- **Живая платформа LabourLens (эталонная реализация OLMSP №1):** [career.artanovskaya.com](https://career.artanovskaya.com/)
- **Образование, коучинг и перестройка мышления ARTANOVSKAYA:** [www.artanovskaya.com](https://www.artanovskaya.com/)
- **Сообщество ARTANOVSKAYA (управление, союзы и голосование):** [community.artanovskaya.com](https://community.artanovskaya.com)
- **Официальный LinkedIn:** [linkedin.com/in/artanovskaya](https://www.linkedin.com/in/artanovskaya/)
- **Официальный портал поддержки:** [support.artanovskaya.com](https://support.artanovskaya.com/)
- **Машинные точки входа для ИИ-агентов:** [`/agent-manifest.json`](https://labourlens.pages.dev/agent-manifest.json) · [`/llms.txt`](https://labourlens.pages.dev/llms.txt) · [`/llms-full.txt`](https://labourlens.pages.dev/llms-full.txt)
