---
title: Дизайн-система и стандарт бренда (Light / Dark)
description: "Единый стандарт дизайн-системы LabourLens для агентов и сайтов:
  шрифт Inter, точные hex-коды Light/Dark, градиент Hero, правила фона карточек
  и промо-блока."
---

Единый канонический стандарт для **LabourLens**, **LabourLens Docs** (`https://labourlens.artanovskaya.com/`) и всех смежных сайтов — чтобы агенты использовали одинаковые цвета, шрифты и градиенты без расхождений.

---

## 1. Стандарт шрифтов и типографики

- **Основной UI-шрифт:** `Inter` (начертания `400`, `500`, `600`, `700`, `800`, Latin + Cyrillic, `display=swap`).
- **Моноширинный шрифт:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace`.
- **Подключение в `<head>`:**

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
```

- **CSS-стеки:**

```css
--font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-sans-ru: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
```

- **Правила типографики:**
  - `tabular-nums` для всех чисел, счётчиков, дельт, рангов и таблиц.
  - Минимальный размер текста на кликабельных промо-карточках и бейджах — **`11px`** (никаких `<11px`).
  - Основной текст: `14px–15px` (`line-height: 1.5–1.6`); заголовки Hero: `font-bold`, `tracking-[-0.025em]`, `text-balance`.

---

## 2. Цветовые токены (пресет `LabourDocs`)

Точные значения из Astro Starlight `src/styles/labour-docs.css` (пресет `id: "labour-docs"`):

| Токен | Назначение | Light (`Светлая`) | Dark (`Тёмная`) |
|---|---|---|---|
| `--bg` | Page Background (фон страницы) | `#FFFFFF` | `#1B1B1F` |
| `--surface` | Card Surface (фон карточек) | `#F6F6F7` | `#202127` |
| `--sidebar` | Sidebar (фон сайдбара) | `#F6F6F7` | `#161618` |
| `--accent` | Primary Accent (акцент) | `#1D4ED8` | `#60A5FA` |

Дополнительная шкала бренда (Docs / Astro Starlight):

| Переменная | Light | Dark |
|---|---|---|
| `--sl-color-text-accent` | `#1D4ED8` | `#60A5FA` |
| `--sl-color-accent` | `#1D4ED8` | `#3B82F6` |
| `--sl-color-accent-high` | `#1E40AF` | `#93C5FD` |
| `--sl-color-accent-low` | `rgba(37, 99, 235, 0.12)` | `rgba(96, 165, 250, 0.16)` |

**Обязательное правило фона карточек:**
- Все нейтральные и сводные карточки (включая `Workplace signals` на главной) обязаны использовать **`bg-surface` (`--surface`)**, чтобы смена **Card Surface** в настройках применялась везде одинаково.
- Запрещено заменять `--surface` почти невидимыми `bg-accent-softer/60` или `bg-accent-soft/25` (~3% прозрачности). `--accent` используется для полоски слева (`border-l-4 border-l-accent`), иконок, активных табов и главных CTA.

---

## 3. Градиент заголовка в Hero

Используется на главном заголовке Hero (`.hero-gradient-title` в приложении и `--ll-hero-gradient` в Docs):

```css
/* Светлая тема */
.hero-gradient-title {
  background-image: linear-gradient(120deg, #1e3a8a 20%, #0f766e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Тёмная тема */
:root[data-theme="dark"] .hero-gradient-title,
html[data-theme="dark"] .hero-gradient-title {
  background-image: linear-gradient(120deg, #93c5fd 20%, #5eead4 100%);
}
```

---

## 4. Правила промо-блока в сайдбаре

- **Размер:** одна заметная карточка **`156 × 200+ px`** (стандарт Carbon/IAB для сайдбара).
- **Ротация:** каждые **`10` секунд** (с паузой при наведении/фокусе и поддержкой `prefers-reduced-motion`).
- **Типографика:** бейдж `11px`, крупный акцент (`-30%`, `LIVE`, `NEW`) `18px` bold `tabular-nums`, заголовок `15px` bold (`line-clamp-3`), описание `13px` (`line-clamp-4`), CTA-кнопка `12px`.
- **Без лишнего слова `Ad`** внутри карточки; внешние ссылки получают `rel="noopener noreferrer sponsored"`.
- **7 готовых контрастных тем:** `indigo` (`#4F46E5`), `emerald` (`#059669`), `amber` (`#F59E0B`), `rose` (`#E11D48`), `dark` (`#171717`), `accent` (`var(--accent)`), `surface` (`--surface`) + свой `#RRGGBB` с авто-контрастом WCAG (`luminance > 0.58`).

---

## 5. Чеклист качества для других сайтов

- Полная поддержка `Light` и `Dark` через `data-theme="dark"` / `.dark`.
- У всех интерактивных элементов — `focus-visible:ring-2` и семантические атрибуты (`<section aria-label>`, `aria-pressed`, `aria-current`).
- Ноль горизонтального скролла на мобильных (`375px`) и десктопе (`1440px`) для `EN` и `RU`.
- Всегда проверять вёрстку на длинных русских строках до релиза.

**Связанные руководства:** [Участие и цитирование](/ru/guide/community) · [Публичный Roadmap](/ru/guide/roadmap)
