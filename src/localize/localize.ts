import en from './languages/en.json';

type TranslationDictionary = Record<string, unknown>;

const languages: Record<string, TranslationDictionary> = {
  en,
};

function resolveTranslation(dictionary: TranslationDictionary | undefined, key: string): string | undefined {
  if (!dictionary) {
    return undefined;
  }

  let current: unknown = dictionary;
  for (const part of key.split('.')) {
    if (typeof current !== 'object' || current === null || !(part in current)) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === 'string' ? current : undefined;
}

export function localize(key: string, search = '', replace = '', language?: string): string {
  const storedLang = typeof localStorage !== 'undefined' ? localStorage.getItem('selectedLanguage') : null;
  const rawLang = language || storedLang || 'en';
  const normalizedLang = rawLang.replace(/['"]+/g, '').replace('-', '_');
  const shortLang = normalizedLang.split('_')[0];

  let translated =
    resolveTranslation(languages[normalizedLang], key) ??
    resolveTranslation(languages[shortLang], key) ??
    resolveTranslation(languages.en, key) ??
    key;

  if (search !== '' && replace !== '') {
    translated = translated.replace(search, replace);
  }

  return translated;
}
