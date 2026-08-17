import en from '@/locales/en.json';
import ar from '@/locales/ar.json';

const dicts = { en, ar };

export const LOCALES = ['en', 'ar'];

export function getDict(locale) {
  return dicts[locale] || en;
}

// t('home.hero.sub') -> string (falls back to the key if missing)
export function makeT(locale) {
  const d = getDict(locale);
  return (path) => {
    const v = path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), d);
    return v == null ? path : v;
  };
}

export function dir(locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

// Prefix an in-app, locale-agnostic path (e.g. '/about/') for the given locale.
// EN stays at root; AR is served under /ar.
export function localeHref(locale, path) {
  if (locale !== 'ar') return path;
  if (path === '/') return '/ar/';
  return '/ar' + path;
}

// The same page path in the *other* locale — used by the language switch.
export function otherLocaleHref(locale, path) {
  return localeHref(locale === 'en' ? 'ar' : 'en', path);
}
