import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { translations, type Lang, type TranslationKey } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, fallbackOrVars?: string | Record<string, string | number>, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "lang";

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "ar";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "ar" || stored === "en") return stored;
  return "ar";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const dir: "rtl" | "ltr" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", dir);
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang, dir]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((p) => (p === "ar" ? "en" : "ar")),
    []
  );

  const t = useCallback(
    (
      key: TranslationKey,
      fallbackOrVars?: string | Record<string, string | number>,
      vars?: Record<string, string | number>
    ) => {
      const entry = translations[key];
      let fallback: string | undefined;
      let interp: Record<string, string | number> | undefined;
      if (typeof fallbackOrVars === "string") {
        fallback = fallbackOrVars;
        interp = vars;
      } else {
        interp = fallbackOrVars;
      }
      const raw = entry ? entry[lang] : undefined;
      let out = raw ?? fallback ?? (key as string);
      if (interp) {
        for (const [k, v] of Object.entries(interp)) {
          out = out.split(`{${k}}`).join(String(v));
        }
      }
      return out;
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, dir, setLang, toggleLang, t }),
    [lang, dir, setLang, toggleLang, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
