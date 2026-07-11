"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/Button";
import { Input, TextArea, Select } from "@/components/ui/Input";
import { DEFAULT_CURRENCY } from "@/lib/config";

const CURRENCIES = ["EGP", "USD", "SAR", "AED", "EUR"];

export default function DecisionInputPage() {
  const { t, locale } = useLanguage();
  const router = useRouter();

  const [productName, setProductName] = useState("");
  const [offeredPrice, setOfferedPrice] = useState("");
  const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ productName?: string; offeredPrice?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!productName.trim()) next.productName = t.input.errors.productNameRequired;
    const priceNum = parseFloat(offeredPrice);
    if (!offeredPrice || isNaN(priceNum) || priceNum <= 0) {
      next.offeredPrice = t.input.errors.priceRequired;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: productName.trim(),
          offeredPrice: parseFloat(offeredPrice),
          currency,
          notes: notes.trim() || undefined,
          language: locale,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setSubmitError(t.input.errors.generic);
        setSubmitting(false);
        return;
      }

      if (data.id) {
        router.push(`/report/${data.id}`);
      } else {
        // DB persistence failed but the real analysis still succeeded —
        // hold it client-side so the report screen can still render.
        const localId = `local-${crypto.randomUUID()}`;
        sessionStorage.setItem(localId, JSON.stringify(data));
        router.push(`/report/${localId}`);
      }
    } catch {
      setSubmitError(t.input.errors.generic);
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-8 text-center animate-fadeSlideUp">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-goldDiagonal shadow-goldGlow">
            <Sparkles size={26} className="text-ink" strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink text-balance">
            {t.input.title}
          </h1>
          <p className="mt-2 text-ink-muted">{t.input.subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-surface-border bg-surface p-6 shadow-goldGlow animate-fadeSlideUp"
        >
          <Input
            label={t.input.productName}
            placeholder={t.input.productNamePlaceholder}
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            error={errors.productName}
          />

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <Input
                label={t.input.offeredPrice}
                placeholder={t.input.offeredPricePlaceholder}
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={offeredPrice}
                onChange={(e) => setOfferedPrice(e.target.value)}
                error={errors.offeredPrice}
              />
            </div>
            <Select
              label={t.input.currency}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>

          <TextArea
            label={t.input.notes}
            placeholder={t.input.notesPlaceholder}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />

          {submitError && (
            <p className="text-sm text-bad text-center">{submitError}</p>
          )}

          <Button type="submit" fullWidth size="lg" loading={submitting}>
            {submitting ? t.input.submitting : t.input.submit}
          </Button>
        </form>
      </main>
    </div>
  );
}
