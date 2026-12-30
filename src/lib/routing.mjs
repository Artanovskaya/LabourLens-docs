/**
 * Shared URL normalization, locale switching, 404 detection, and safe internal path helpers.
 * Pure ESM so both Astro Starlight runtime/middleware and Node unit tests share identical logic.
 */

export function is404Route(rawPath = '', entryId = '') {
  if (entryId === '404') return true;
  const cleaned = String(rawPath || '')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+$/, '');
  return (
    cleaned === '/404' ||
    cleaned === '/404.html' ||
    cleaned === '/ru/404' ||
    cleaned === '/ru/404.html'
  );
}

export function normalizePathname(rawPath = '') {
  const pathOnly = String(rawPath || '').split('?')[0].split('#')[0];
  if (!pathOnly || pathOnly === '/' || pathOnly === '/index.html') return '/';
  if (
    pathOnly === '/ru.html' ||
    pathOnly === '/ru' ||
    pathOnly === '/ru/' ||
    pathOnly === '/ru/index.html'
  ) {
    return '/ru/';
  }

  let normalized = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  if (normalized.endsWith('/index.html')) {
    normalized = normalized.slice(0, -'/index.html'.length) || '/';
  } else if (normalized.endsWith('.html')) {
    normalized = normalized.slice(0, -'.html'.length) || '/';
  }

  if (normalized === '/ru') return '/ru/';
  if (normalized.length > 1 && normalized !== '/ru/' && normalized.endsWith('/')) {
    normalized = normalized.replace(/\/+$/, '') || '/';
  }
  return normalized;
}

export function normalizeHref(href, isRu) {
  if (
    !href ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('#')
  ) {
    return href;
  }

  const hashIdx = href.indexOf('#');
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;

  let normalized = normalizePathname(withoutHash);
  if (
    isRu &&
    (normalized.startsWith('/guide/') || normalized.startsWith('/developers/')) &&
    !normalized.startsWith('/ru/')
  ) {
    normalized = `/ru${normalized}`;
  }
  return `${normalized}${hash}`;
}

export function toBasePath(rawPathname = '') {
  if (is404Route(rawPathname)) {
    return '/';
  }
  let path = normalizePathname(rawPathname);
  if (path === '/ru/' || path === '/ru') {
    return '/';
  }
  if (path.startsWith('/ru/')) {
    return path.slice('/ru'.length) || '/';
  }
  return path;
}

export function localizedHref(localeKey, basePath) {
  const cleanBase = toBasePath(basePath);
  if (localeKey === 'root' || localeKey === 'en') {
    return cleanBase;
  }
  return cleanBase === '/' ? `/${localeKey}/` : `/${localeKey}${cleanBase}`;
}

export function isSafeInternalPath(candidate) {
  if (typeof candidate !== 'string' || candidate.length === 0) return false;
  if (!candidate.startsWith('/') || candidate.startsWith('//')) return false;
  if (candidate.includes('\\')) return false;
  if (/[\u0000-\u001f\u007f]/.test(candidate)) return false;
  return true;
}
