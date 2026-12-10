import { stripBase, withBase } from './paths';

export const locales = ['pl', 'en'] as const;
export type Locale = typeof locales[number];

// The Polish route is the shared identifier for both language versions.
export const notesPath = '/notatki';
export const cvPath = '/cv';

export function getLocale(pathname: string): Locale {
    const firstSegment = stripBase(pathname).split('/')[1];
    return locales.find((locale) => locale === firstSegment) ?? 'pl';
}

export function withoutLocale(pathname: string): string {
    const path = stripBase(pathname);
    const locale = getLocale(pathname);
    if (locale === 'pl') return path;
    const translatedPath = path.slice(locale.length + 1) || '/';
    return translatedPath
        .replace(/^\/notes(?=\/|$)/, notesPath)
        .replace(/^\/resume(?=\/|$)/, cvPath);
}

export function localPath(locale: Locale, path: string): string {
    if (locale === 'pl') return path;
    const translatedPath = path
        .replace(/^\/notatki(?=\/|[?#]|$)/, '/notes')
        .replace(/^\/cv(?=\/|[?#]|$)/, '/resume');
    return `/${locale}${translatedPath}`;
}

export function localHref(locale: Locale, path: string): string {
    return withBase(localPath(locale, path));
}

export const languageNames = { pl: 'Polski', en: 'English' };

export const messages = {
    pl: {
        navigation: 'Menu główne', languageLabel: 'język', language: 'Zmień język na angielski',
        theme: 'motyw', dark: 'ciemny', light: 'jasny', switchTheme: 'Zmień motyw na',
        search: 'szukaj', searchArticles: 'Szukaj wpisów', navigate: 'Nawiguj',
        open: 'Otwórz', close: 'Zamknij', loading: 'Wczytywanie…',
        unavailable: 'Wyszukiwarka jest niedostępna.', noResults: 'Brak pasujących wpisów.',
        read: 'min czytania', breadcrumb: 'Ścieżka nawigacji', tags: 'Tagi',
        tagged: 'Wpisy z tagiem', results: 'Liczba wpisów', onThisPage: 'Na tej stronie',
        connections: 'Powiązania', cites: 'Cytuje', citedBy: 'Cytowany przez',
        notFound: 'Nie znaleziono strony', missingPage: 'Żądana strona nie istnieje.',
        backHome: 'Wróć na stronę główną',
    },
    en: {
        navigation: 'Main navigation', languageLabel: 'language', language: 'Switch to Polish',
        theme: 'theme', dark: 'dark', light: 'light', switchTheme: 'Switch theme to',
        search: 'search', searchArticles: 'Search articles', navigate: 'Navigate',
        open: 'Open', close: 'Close', loading: 'Loading…',
        unavailable: 'Search is unavailable.', noResults: 'No matching articles found.',
        read: 'min read', breadcrumb: 'Breadcrumb', tags: 'Tags',
        tagged: 'Articles tagged with', results: 'Articles found', onThisPage: 'On this page',
        connections: 'Connections', cites: 'Cites', citedBy: 'Cited by',
        notFound: 'Page not found', missingPage: 'The page you are looking for does not exist.',
        backHome: 'Go back home',
    },
} as const;
