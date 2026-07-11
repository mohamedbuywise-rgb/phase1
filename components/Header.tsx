"use client";

import { Clock } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-base/85 border-b border-surface-border">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-goldGlow" />
          <span className="text-lg font-bold text-ink">{t.appName}</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Stub link in Phase 1 — becomes a real route in Phase 2 (Section 11) */}
          <button
            className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-gold transition-colors cursor-not-allowed opacity-60"
            title="Available in Phase 2"
            disabled
          >
            <Clock size={16} />
            {t.nav.history}
          </button>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
