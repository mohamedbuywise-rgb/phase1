"use client";

import { TrendingUp, AlertCircle, Check, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Card, CardTitle } from "@/components/ui/Card";
import type { RegretLevel } from "@/types/analysis";

const REGRET_COLOR: Record<RegretLevel, string> = {
  low: "text-good",
  medium: "text-gold",
  high: "text-bad",
};

export function FutureRegretRow({
  futureCompatibility,
  regretLevel,
  regretJustification,
}: {
  futureCompatibility: string;
  regretLevel: RegretLevel;
  regretJustification: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card>
        <CardTitle icon={<TrendingUp size={18} />} className="mb-3">{t.report.futureCompatibility}</CardTitle>
        <p className="text-ink-muted leading-relaxed text-sm">{futureCompatibility}</p>
      </Card>
      <Card>
        <CardTitle icon={<AlertCircle size={18} />} className="mb-3">{t.report.regretProbability}</CardTitle>
        <p className={`text-sm font-bold mb-1 ${REGRET_COLOR[regretLevel]}`}>
          {t.report.regretLevels[regretLevel]}
        </p>
        <p className="text-ink-muted leading-relaxed text-sm">{regretJustification}</p>
      </Card>
    </div>
  );
}

export function ProsConsRow({ pros, cons }: { pros: string[]; cons: string[] }) {
  const { t, dir } = useLanguage();

  const ConsCard = (
    <Card key="cons">
      <CardTitle icon={<X size={18} className="text-bad" />} className="mb-3">{t.report.cons}</CardTitle>
      <ul className="space-y-2">
        {cons.map((c, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
            <X size={16} className="text-bad mt-0.5 shrink-0" />
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </Card>
  );

  const ProsCard = (
    <Card key="pros">
      <CardTitle icon={<Check size={18} className="text-good" />} className="mb-3">{t.report.pros}</CardTitle>
      <ul className="space-y-2">
        {pros.map((p, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
            <Check size={16} className="text-good mt-0.5 shrink-0" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </Card>
  );

  // Cons card first when direction is RTL (Section 6).
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {dir === "rtl" ? [ConsCard, ProsCard] : [ProsCard, ConsCard]}
    </div>
  );
}
