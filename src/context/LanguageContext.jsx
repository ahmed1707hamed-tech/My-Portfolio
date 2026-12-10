import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  STORAGE_KEY,
  getDirection,
  isSupportedLanguage,
  translations,
} from '../i18n';
import { LanguageContext } from './languageContext';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(DEFAULT_LANGUAGE);
  const [hasSyncedStorage, setHasSyncedStorage] = useState(false);

  // Sync saved preference after mount to prevent SSR/hydration mismatches
  useIsomorphicLayoutEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
      if (savedLanguage && isSupportedLanguage(savedLanguage)) {
        setLanguageState(savedLanguage);
      }
    } catch {
      // Ignore storage access errors (e.g. private browsing restrictions)
    } finally {
      setHasSyncedStorage(true);
    }
  }, []);

  const dir = getDirection(language);
  const isRTL = dir === 'rtl';
  const t = translations[language] || translations[DEFAULT_LANGUAGE];

  useIsomorphicLayoutEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = t.meta.title;
  }, [language, dir, t.meta.title]);

  useEffect(() => {
    if (!hasSyncedStorage || typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language, hasSyncedStorage]);

  const setLanguage = useCallback((nextLang) => {
    if (isSupportedLanguage(nextLang)) {
      setLanguageState(nextLang);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const value = useMemo(
    () => ({
      language,
      dir,
      isRTL,
      t,
      setLanguage,
      toggleLanguage,
    }),
    [language, dir, isRTL, t, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
