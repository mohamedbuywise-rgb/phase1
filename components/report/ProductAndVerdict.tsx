"use client";

import { Search, ListChecks, TriangleAlert } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Card, CardTitle } from "@/components/ui/Card";
import { CategoryIconTile } from "@/components/CategoryIconTile";
import type { DealAnalysis, Verdict } from "@/types/analysis";

const VERDICT_STYLES: Record<Verdict, { bg: string; text: string }> = {
  good: { bg: "bg-good-bg border-good/40", text: "text-good" },
  fair: { bg: "bg-gold/10 border-gold/40", text: "text-gold" },
  bad: { bg: "bg-bad-bg border-bad/40", text: "text-bad" },
};

export function ProductHeader({
  productName,
  offeredPrice,
  currency,
}: {
  productName: string;
  offeredPrice: number;
  currency: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-4 animate-fadeSlideUp">
      <CategoryIconTile productName={productName} size="lg" />
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-gold text-balance truncate">{productName}</h1>
        <span className="mt-1 inline-block rounded-full border border-surface-border bg-surface px-3 py-1 text-sm text-ink-muted">
          {t.report.offeredPriceBadge}: {offeredPrice.toLocaleString()} {currency}
        </span>
      </div>
    </div>
  );
}

export function MarketOverviewCard({ overview }: { overview: string }) {
  const { t } = useLanguage();
  return (
    <Card>
      <CardTitle icon={<Search size={18} />} className="mb-3">{t.report.marketOverviewTitle}</CardTitle>
      <p className="text-ink-muted leading-relaxed">{overview}</p>
    </Card>
  );
}

export function FinalVerdictCard({
  verdict,
  reasoningPoints,
}: {
  verdict: Verdict;
  reasoningPoints: string[];
}) {
  const { t } = useLanguage();
  const style = VERDICT_STYLES[verdict];

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <CardTitle icon={<ListChecks size={18} />} className="mb-0">
          {t.report.finalVerdictTitle}
        </CardTitle>
        <span className={`rounded-full border px-3 py-1 text-sm font-bold ${style.bg} ${style.text}`}>
          {t.report.verdictLabels[verdict]}
        </span>
      </div>
      <ol className="space-y-2 list-decimal list-inside text-ink-muted leading-relaxed marker:text-gold marker:font-bold">
        {reasoningPoints.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ol>
    </Card>
  );
}

export function BeforeYouBuyBox({ text }: { text: string }) {
  const { t } = useLanguage();
  return (
    <Card tint="warn" className="flex gap-3 items-start">
      <TriangleAlert size={20} className="text-warn mt-0.5 shrink-0" />
      <div>
        <p className="text-sm font-bold text-warn mb-1">{t.report.beforeYouBuy}</p>
        <p className="text-ink-muted leading-relaxed">{text}</p>
      </div>
    </Card>
  );
}
