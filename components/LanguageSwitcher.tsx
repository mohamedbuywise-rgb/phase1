"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center gap-1.5 rounded-full border border-surface-border bg-surface px-3 py-1.5 text-sm font-semibold text-ink-muted hover:text-gold hover:border-gold/40 transition-colors"
      aria-label="Switch language / تبديل اللغة"
    >
      <Globe size={16} className="text-gold" />
      <span>{locale === "ar" ? "EN" : "AR"}</span>
    </button>
  );
}
