import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { HI } from './hi';
import { LANG_OPTIONS, type SupportedLang, type TranslationPack } from './types';

export { LANG_OPTIONS, type SupportedLang, type TranslationPack };

const STORAGE_KEY = 'ovnta_lang';
const GURMUKHI_FONT_URL =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Gurmukhi:wght@400;500;600;700;800&display=swap';

const packCache: Partial<Record<SupportedLang, TranslationPack>> = {
  hi: HI,
};

async function loadLangPack(lang: SupportedLang): Promise<TranslationPack> {
  const cached = packCache[lang];
  if (cached) return cached;
  if (lang === 'en') {
    const mod = await import('./en');
    packCache.en = mod.EN;
    return mod.EN;
  }
  if (lang === 'pa') {
    const mod = await import('./pa');
    packCache.pa = mod.PA;
    return mod.PA;
  }
  return HI;
}

function ensureGurmukhiFont(): void {
  if (document.getElementById('ovnta-gurmukhi-font')) return;
  const link = document.createElement('link');
  link.id = 'ovnta-gurmukhi-font';
  link.rel = 'stylesheet';
  link.href = GURMUKHI_FONT_URL;
  document.head.appendChild(link);
}

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (next: SupportedLang) => void;
  t: TranslationPack;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): SupportedLang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'pa') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'hi';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLang>(readInitialLang);
  const [pack, setPack] = useState<TranslationPack>(() => packCache[lang] ?? HI);

  const setLang = useCallback((next: SupportedLang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'pa') ensureGurmukhiFont();

    let cancelled = false;
    const cached = packCache[lang];
    if (cached) {
      setPack(cached);
    } else {
      loadLangPack(lang).then((loaded) => {
        if (!cancelled) setPack(loaded);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: pack,
    }),
    [lang, setLang, pack]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useTranslation(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within LanguageProvider');
  }
  return ctx;
}
