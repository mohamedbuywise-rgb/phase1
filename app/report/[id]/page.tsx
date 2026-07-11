"use client";

import { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { GoldSpinner } from "@/components/ui/GoldSpinner";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  ProductHeader,
  MarketOverviewCard,
  FinalVerdictCard,
  BeforeYouBuyBox,
} from "@/components/report/ProductAndVerdict";
import { FutureRegretRow, ProsConsRow } from "@/components/report/InsightsGrid";
import {
  BasedOnProfileHeading,
  BetterAlternatives,
  NegotiationScriptCard,
} from "@/components/report/AlternativesAndScript";
import {
  HiddenRisksCard,
  FinalTipCard,
  FeedbackStub,
  FooterActionsStub,
  AskAssistantBubbleStub,
} from "@/components/report/ClosingSections";
import type { DealAnalysis } from "@/types/analysis";

interface ReportData {
  productName: string;
  offeredPrice: number;
  currency: string;
  analysis: DealAnalysis;
}

export default function ReportPage({ params }: { params: { id: string } }) {
  const { t, locale } = useLanguage();
  const [data, setData] = useState<ReportData | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    setStatus("loading");

    if (params.id.startsWith("local-")) {
      const raw = sessionStorage.getItem(params.id);
      if (!raw) {
        setStatus("error");
        return;
      }
      const parsed = JSON.parse(raw);
      setData({
        productName: parsed.productName,
        offeredPrice: parsed.offeredPrice,
        currency: parsed.currency,
        analysis: parsed.analysis,
      });
      setStatus("ready");
      return;
    }

    try {
      const res = await fetch(`/api/report/${params.id}`);
      const json = await res.json();
      if (!res.ok || json.error) {
        setStatus("error");
        return;
      }
      const r = json.report;
      setData({
        productName: r.product_name,
        offeredPrice: Number(r.offered_price),
        currency: r.currency,
        analysis: r.analysis,
      });
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [params.id]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="min-h-screen pb-16">
      <Header />

      {status === "loading" && (
        <div className="flex flex-col items-center justify-center gap-4 py-28">
          <GoldSpinner />
          <p className="text-ink font-semibold">{t.loading.pleaseWait}</p>
          <p className="text-sm text-ink-muted">{t.loading.synthesizing}</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center justify-center gap-4 py-28 px-4 text-center">
          <p className="text-lg font-bold text-ink">{t.errors.analysisFailedTitle}</p>
          <p className="text-ink-muted max-w-sm">{t.errors.analysisFailedBody}</p>
          <Button onClick={load}>{t.errors.retry}</Button>
        </div>
      )}

      {status === "ready" && data && (
        <main className="mx-auto max-w-2xl px-4 py-8 space-y-5">
          <ProductHeader
            productName={data.productName}
            offeredPrice={data.offeredPrice}
            currency={data.currency}
          />

          <MarketOverviewCard overview={data.analysis.marketOverview[locale]} />

          <FinalVerdictCard
            verdict={data.analysis.verdict}
            reasoningPoints={data.analysis.reasoningPoints[locale]}
          />

          <BeforeYouBuyBox text={data.analysis.preRecommendation[locale]} />

          <FutureRegretRow
            futureCompatibility={data.analysis.futureCompatibility[locale]}
            regretLevel={data.analysis.regretLevel}
            regretJustification={data.analysis.regretJustification[locale]}
          />

          <ProsConsRow pros={data.analysis.pros[locale]} cons={data.analysis.cons[locale]} />

          <BasedOnProfileHeading />

          <BetterAlternatives
            alternatives={data.analysis.betterAlternatives}
            locale={locale}
            currency={data.currency}
          />

          <NegotiationScriptCard script={data.analysis.negotiationScript.default[locale]} />

          <HiddenRisksCard risks={data.analysis.hiddenRisks[locale]} />

          <FinalTipCard tip={data.analysis.finalTip[locale]} />

          <FeedbackStub />

          <FooterActionsStub />
        </main>
      )}

      <AskAssistantBubbleStub />
    </div>
  );
}
