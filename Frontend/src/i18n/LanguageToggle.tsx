import { Languages } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface LanguageToggleProps {
  className?: string;
  variant?: "navbar" | "drawer";
}

export function LanguageToggle({ className = "", variant = "navbar" }: LanguageToggleProps) {
  const { lang, toggleLang, t } = useLanguage();
  const next = lang === "ar" ? "EN" : "ع";
  const aria = t("lang.toggle");

  if (variant === "drawer") {
    return (
      <button
        type="button"
        onClick={toggleLang}
        aria-label={aria}
        className={`w-full inline-flex items-center justify-center gap-2 h-11 rounded-full border border-amber-200 text-amber-800 hover:bg-amber-50 transition-colors text-sm font-medium ${className}`}
      >
        <Languages className="w-4 h-4" />
        {t("lang.toggle")}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={aria}
      title={aria}
      className={`inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full border border-amber-200 text-amber-800 hover:bg-amber-50 transition-colors text-xs font-semibold ${className}`}
    >
      <Languages className="w-4 h-4" />
      <span className="hidden sm:inline">{next}</span>
    </button>
  );
}
