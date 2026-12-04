"use client";

import Link from "next/link";
import { useT } from "./Language";

const tiers = [
  ["30 or more days before check-in: 90% refund.", "चेक-इन से 30 या अधिक दिन पहले: 90% वापसी।"],
  ["15–29 days: 70% refund.", "15–29 दिन: 70% वापसी।"],
  ["7–14 days: 50% refund.", "7–14 दिन: 50% वापसी।"],
  ["Under 7 days: no refund.", "7 दिन से कम: कोई वापसी नहीं।"],
] as const;

export function CancellationSummary() {
  const { t } = useT();
  return (
    <div>
      <h2 className="font-serif text-2xl">{t("Cancellation", "रद्द करना")}</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">
        {tiers.map(([en, hi]) => (
          <li key={en}>{t(en, hi)}</li>
        ))}
      </ul>
      <Link className="mt-2 inline-block underline" href="/terms">{t("Full terms", "पूरे नियम")}</Link>
    </div>
  );
}
