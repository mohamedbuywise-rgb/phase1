"use client";

import { ShieldAlert, Lightbulb, ThumbsUp, ThumbsDown, Share2, RotateCcw, MessageCircle, Save } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function HiddenRisksCard({ risks }: { risks: string[] }) {
  const { t } = useLanguage();
  return (
    <Card>
      <CardTitle icon={<ShieldAlert size={18} />} className="mb-3">{t.report.hiddenRisks}</CardTitle>
      <ul className="space-y-2">
        {risks.map((r, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
            <ShieldAlert size={15} className="text-warn mt-0.5 shrink-0" />
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function FinalTipCard({ tip }: { tip: string }) {
  const { t } = useLanguage();
  return (
    <div className="rounded-2xl border border-gold/40 bg-surface p-8 text-center shadow-goldGlowStrong">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
        <Lightbulb size={26} className="text-gold" strokeWidth={1.5} />
      </div>
      <p className="text-xs uppercase tracking-widest text-gold-dim font-bold mb-3">
        {t.report.finalTip}
      </p>
      <p className="font-display text-xl leading-relaxed text-ink text-balance">{tip}</p>
    </div>
  );
}

// Stub: full logic (persisting feedback) wired in Phase 3, Section 27.
export function FeedbackStub() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <p className="text-sm text-ink-muted">{t.report.feedbackPrompt}</p>
      <div className="flex gap-3">
        <button
          className="rounded-full border border-surface-border bg-surface p-2.5 text-ink-muted hover:text-good hover:border-good/40 transition-colors"
          disabled
          title="Available in Phase 3"
        >
          <ThumbsUp size={18} />
        </button>
        <button
          className="rounded-full border border-surface-border bg-surface p-2.5 text-ink-muted hover:text-bad hover:border-bad/40 transition-colors"
          disabled
          title="Available in Phase 3"
        >
          <ThumbsDown size={18} />
        </button>
      </div>
    </div>
  );
}

// Section 10: full save/share behavior wired in Phase 2. Layout slot only.
export function FooterActionsStub() {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
      <Button variant="secondary" disabled title="Available in Phase 2">
        <Save size={16} />
        {t.report.saveToHistory}
      </Button>
      <Button variant="secondary" disabled title="Available in Phase 3">
        <Share2 size={16} />
        {t.report.shareReport}
      </Button>
      <Link href="/" className="contents">
        <Button variant="outline">
          <RotateCcw size={16} />
          {t.report.newDecision}
        </Button>
      </Link>
    </div>
  );
}

// Section 9: full chat wired in Phase 2. Floating stub bubble only.
export function AskAssistantBubbleStub() {
  const { t } = useLanguage();
  return (
    <button
      className="fixed bottom-6 end-6 z-40 flex items-center gap-2 rounded-full bg-gold px-5 py-3.5 text-base font-bold text-base shadow-goldGlowStrong hover:bg-gold-light transition-colors cursor-not-allowed opacity-90"
      disabled
      title="Available in Phase 2"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">{t.report.askAssistant}</span>
    </button>
  );
}
