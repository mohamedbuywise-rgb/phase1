"use client";

import { useState } from "react";
import { User, Compass, MessageSquareText, Copy, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Card, CardTitle } from "@/components/ui/Card";
import { CategoryIconTile } from "@/components/CategoryIconTile";
import type { AlternativeProduct } from "@/types/analysis";

export function BasedOnProfileHeading() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-2 pt-2">
      <User size={18} className="text-gold" />
      <h2 className="text-lg font-bold text-ink">{t.report.basedOnProfile}</h2>
    </div>
  );
}

export function BetterAlternatives({
  alternatives,
  locale,
  currency,
}: {
  alternatives: AlternativeProduct[];
  locale: "ar" | "en";
  currency: string;
}) {
  const { t } = useLanguage();
  return (
    <Card>
      <CardTitle icon={<Compass size={18} />} className="mb-3">{t.report.betterAlternatives}</CardTitle>
      <div className="space-y-3">
        {alternatives.map((alt, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-xl border border-surface-border bg-base/40 p-3"
          >
            <CategoryIconTile productName={alt.name[locale]} size="sm" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <h4 className="font-semibold text-ink">{alt.name[locale]}</h4>
                <span className="text-sm text-gold font-bold">
                  {alt.estimatedPrice.toLocaleString()} {currency}
                </span>
              </div>
              <p className="text-sm text-ink-muted mt-1 leading-relaxed">{alt.reason[locale]}</p>
              <p className="text-sm text-ink-faint mt-1 leading-relaxed italic">
                {alt.whySuitable[locale]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function NegotiationScriptCard({ script }: { script: string }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard permission denied — non-fatal, user can still select text manually.
    }
  }

  return (
    <Card>
      <CardTitle icon={<MessageSquareText size={18} />} className="mb-3">{t.report.negotiationScript}</CardTitle>
      <p className="text-ink-muted leading-relaxed bg-base/40 rounded-xl border border-surface-border p-3 text-sm">
        {script}
      </p>
      <button
        onClick={handleCopy}
        className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-light transition-colors"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? t.report.copied : t.report.copy}
      </button>
    </Card>
  );
}
