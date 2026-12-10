import en from './en';
import ar from './ar';

export const DEFAULT_LANGUAGE = 'en';
export const SUPPORTED_LANGUAGES = ['en', 'ar'];
export const STORAGE_KEY = 'portfolio_language';

export const translations = {
  en,
  ar,
};

export const isSupportedLanguage = (lang) =>
  SUPPORTED_LANGUAGES.includes(lang);

export const getDirection = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');
