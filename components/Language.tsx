"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { isHindiPath, type Locale } from "@/lib/locale";

const LanguageContext = createContext<{
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (en: string, hi: string) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const routeLang: Locale = isHindiPath(pathname) ? "hi" : "en";
  const [lang, setLangState] = useState<Locale>(routeLang);
  const [trackedPath, setTrackedPath] = useState(pathname);

  if (pathname !== trackedPath) {
    setTrackedPath(pathname);
    setLangState(routeLang);
  }

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const setLang = (next: Locale) => setLangState(next);
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useT must be used within LanguageProvider");
  return context;
}
