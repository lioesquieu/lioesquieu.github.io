export type Locale = 'zh' | 'en';

export const defaultLocale: Locale = 'zh';
export const locales: Locale[] = ['zh', 'en'];

import zh from './zh.json';
import en from './en.json';

type Dict = Record<string, string>;

const dicts: Record<Locale, Dict> = { zh, en };

export function t(lang: Locale, key: string): string {
  const dict = dicts[lang] ?? dicts[defaultLocale];
  return dict[key] ?? dicts[defaultLocale][key] ?? key;
}

export function localizedPath(lang: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLocale) return normalized;
  if (normalized === '/') return `/${lang}/`;
  return `/${lang}${normalized}`;
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'zh' ? 'en' : 'zh';
}

export function htmlLang(lang: Locale): string {
  return lang === 'zh' ? 'zh-CN' : 'en';
}
