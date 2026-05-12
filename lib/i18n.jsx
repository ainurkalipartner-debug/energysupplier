"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { translations } from "@/lib/translations";

const LangContext = createContext({
  lang: "ru",
  setLang: () => {},
  t: translations.ru,
  ready: false,
});

const STORAGE_KEY = "es_lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("ru");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "kz" || saved === "ru") {
        setLangState(saved);
      }
    } catch (e) {
      // ignore
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = translations[lang].htmlLang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // ignore
    }
  }, []);

  const value = {
    lang,
    setLang,
    t: translations[lang],
    ready,
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
