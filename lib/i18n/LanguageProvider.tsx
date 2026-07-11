"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { translations, Locale, TranslationShape } from "./translations";

interface LanguageContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: TranslationShape;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "deal-decision-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default to Arabic on first load (Section 3).
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored === "ar" || stored === "en") {
      setLocaleState(stored);
    }
    setHydrated(true);
  }, []);

  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    // Swap the font family class at the root so Arabic/Latin fonts apply
    // globally without per-component overrides.
    document.documentElement.classList.toggle("font-arabic", locale === "ar");
    document.documentElement.classList.toggle("font-latin", locale === "en");
  }, [locale, dir]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const toggleLocale = () => setLocale(locale === "ar" ? "en" : "ar");

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir,
      t: translations[locale],
      setLocale,
      toggleLocale,
    }),
    [locale, dir]
  );

  // Avoid a flash of the wrong direction before localStorage is read.
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-base" aria-hidden="true" />
    );
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
