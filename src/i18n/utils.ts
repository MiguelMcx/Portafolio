import es from './es.json';
import en from './en.json';

export type Lang = 'es' | 'en';
export const ui = { es, en } as const;
export const SITE = 'https://miguelmacias.dev';
export const SOCIAL = {
  github: 'https://github.com/MiguelMcx',
  linkedin: 'https://www.linkedin.com/in/miguel-macias-del-pino-5b7834262/',
};

/** Devuelve el campo en el idioma pedido; si falta la traducción, usa el español. */
export function pick<T extends { en?: Record<string, any> }, K extends keyof T & string>(
  data: T,
  lang: Lang,
  key: K,
): T[K] {
  if (lang === 'en' && data.en && data.en[key]) return data.en[key] as T[K];
  return data[key];
}

export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
