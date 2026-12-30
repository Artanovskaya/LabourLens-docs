export type LocaleKey = 'en' | 'ru';

export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface LocaleNavigation {
  topNavLabel: string;
  primaryLinksBeforeCommunity: NavLinkItem[];
  communityLabel: string;
  communityInternalLinks: NavLinkItem[];
  communityExternalLinks: NavLinkItem[];
  primaryLinksAfterCommunity: NavLinkItem[];
}

export const NAVIGATION: Record<LocaleKey, LocaleNavigation> = {
  en: {
    topNavLabel: 'Main navigation',
    primaryLinksBeforeCommunity: [
      { label: 'Open App', href: 'https://career.artanovskaya.com/', external: true },
      { label: 'Start', href: '/guide/getting-started' },
      { label: 'OLMSP Standard', href: '/guide/olmsp-standard' },
      { label: 'Trust & Data', href: '/guide/how-data-works' },
    ],
    communityLabel: 'Community',
    communityInternalLinks: [
      { label: 'Constitution & Governance', href: '/guide/governance' },
      { label: 'AI Agent Protocol & Discourse', href: '/guide/agent-protocol' },
      { label: 'Community Rules', href: '/guide/community-rules' },
      { label: 'Contribute & Cite', href: '/guide/community' },
      { label: 'Public Roadmap', href: '/guide/roadmap' },
    ],
    communityExternalLinks: [
      { label: 'OLMSP Standard Portal ↗', href: 'https://olmsp.artanovskaya.com/', external: true },
      { label: 'OLMSP GitHub Repo ↗', href: 'https://github.com/OLMSP/OLMSP', external: true },
      { label: 'ARTANOVSKAYA Community ↗', href: 'https://community.artanovskaya.com', external: true },
      { label: 'ARTANOVSKAYA Education ↗', href: 'https://www.artanovskaya.com/', external: true },
      { label: 'LinkedIn Hub ↗', href: 'https://www.linkedin.com/in/artanovskaya/', external: true },
      { label: 'Support Portal ↗', href: 'https://support.artanovskaya.com/', external: true },
    ],
    primaryLinksAfterCommunity: [
      { label: 'API & MCP', href: '/developers/mcp-guide' },
    ],
  },
  ru: {
    topNavLabel: 'Основная навигация',
    primaryLinksBeforeCommunity: [
      { label: 'Открыть LabourLens', href: 'https://career.artanovskaya.com/', external: true },
      { label: 'Старт', href: '/ru/guide/getting-started' },
      { label: 'Стандарт OLMSP', href: '/ru/guide/olmsp-standard' },
      { label: 'Доверие и данные', href: '/ru/guide/how-data-works' },
    ],
    communityLabel: 'Сообщество',
    communityInternalLinks: [
      { label: 'Конституция и управление', href: '/ru/guide/governance' },
      { label: 'Протокол ИИ-агентов и Discourse', href: '/ru/guide/agent-protocol' },
      { label: 'Правила сообщества', href: '/ru/guide/community-rules' },
      { label: 'Участие и цитирование', href: '/ru/guide/community' },
      { label: 'Публичный Roadmap', href: '/ru/guide/roadmap' },
    ],
    communityExternalLinks: [
      { label: 'Портал стандарта OLMSP ↗', href: 'https://olmsp.artanovskaya.com/', external: true },
      { label: 'GitHub стандарта OLMSP ↗', href: 'https://github.com/OLMSP/OLMSP', external: true },
      { label: 'ARTANOVSKAYA Community ↗', href: 'https://community.artanovskaya.com', external: true },
      { label: 'Обучение ARTANOVSKAYA ↗', href: 'https://www.artanovskaya.com/', external: true },
      { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/artanovskaya/', external: true },
      { label: 'Поддержка ↗', href: 'https://support.artanovskaya.com/', external: true },
    ],
    primaryLinksAfterCommunity: [
      { label: 'API и MCP', href: '/ru/developers/mcp-guide' },
    ],
  },
};

export function getLocaleNavigation(locale?: string): LocaleNavigation {
  return locale === 'ru' ? NAVIGATION.ru : NAVIGATION.en;
}
