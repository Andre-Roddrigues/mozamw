import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import pt from "@/messages/pt.json";
import en from "@/messages/en.json";

export type Locale = "pt" | "en";
type Messages = typeof pt;

const dictionaries: Record<Locale, Messages> = { pt, en };

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: <T = string>(path: string) => T;
  messages: Messages;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "app.locale";

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "pt";
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    return stored === "en" || stored === "pt" ? stored : "pt";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const messages = dictionaries[locale];
    const t = <T,>(path: string): T => {
      const parts = path.split(".");
      let curr: any = messages;
      for (const p of parts) {
        if (curr == null) break;
        curr = curr[p];
      }
      return (curr ?? path) as T;
    };
    return { locale, setLocale: setLocaleState, t, messages };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};
